// macOS / SceneKit. Input is the compiled MuJoCo visual geometry in OBJ form.
import AppKit
import Metal
import SceneKit

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let scene = try SCNScene(url: input, options: [.checkConsistency: true])
let root = scene.rootNode
let (minimum, maximum) = root.boundingBox
let mid = (minimum.y + maximum.y) / 2
let height = maximum.y - minimum.y
scene.background.contents = NSColor.black

func material(_ brightness: CGFloat, metal: CGFloat) -> SCNMaterial {
    let surface = SCNMaterial()
    surface.lightingModel = .physicallyBased
    surface.diffuse.contents = NSColor(white: brightness, alpha: 1)
    surface.metalness.contents = metal
    surface.roughness.contents = 0.38
    surface.isDoubleSided = true
    return surface
}

let shell = material(0.66, metal: 0.26)
let housings = material(0.29, metal: 0.38)
root.enumerateChildNodes { node, _ in
    let key = (node.name ?? "").lowercased()
    node.geometry?.materials = [key.contains("pitch") || key.contains("roll") || key.contains("yaw") ? housings : shell]
}

func light(_ kind: SCNLight.LightType, _ intensity: CGFloat, _ position: SCNVector3) {
    let emitter = SCNLight()
    emitter.type = kind
    emitter.intensity = intensity
    emitter.color = NSColor.white
    emitter.attenuationStartDistance = 0
    emitter.attenuationEndDistance = 6
    let node = SCNNode()
    node.light = emitter
    node.position = position
    node.look(at: SCNVector3(0, mid, 0))
    root.addChildNode(node)
}

light(.ambient, 100, SCNVector3(0, 0, 1))
light(.directional, 850, SCNVector3(-1.25, 1.75, 1.10))
light(.directional, 280, SCNVector3(1.2, 0.88, 0.45))
light(.directional, 1060, SCNVector3(0.65, 1.3, -1.1))

let camera = SCNCamera()
camera.usesOrthographicProjection = true
camera.zNear = 0.01
camera.zFar = 12
let eye = SCNNode()
eye.camera = camera
root.addChildNode(eye)

let renderer = SCNRenderer(device: MTLCreateSystemDefaultDevice(), options: nil)
renderer.scene = scene
renderer.pointOfView = eye

func render(_ name: String, size: CGSize, eyePosition: SCNVector3, target: SCNVector3, scale: Double) throws {
    eye.position = eyePosition
    eye.look(at: target)
    camera.orthographicScale = scale
    let image = renderer.snapshot(atTime: 0, with: size, antialiasingMode: .multisampling4X)
    guard let tiff = image.tiffRepresentation,
          let bitmap = NSBitmapImageRep(data: tiff),
          let data = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.92])
    else { throw CocoaError(.fileWriteUnknown) }
    try data.write(to: output.appendingPathComponent(name))
}

try render("sprite-studio.jpg", size: CGSize(width: 1152, height: 1408),
           eyePosition: SCNVector3(-0.93, mid + 0.12, 2.7), target: SCNVector3(0, mid, 0), scale: Double(height) * 0.55)
try render("sprite-profile.jpg", size: CGSize(width: 1056, height: 1280),
           eyePosition: SCNVector3(1.6, mid + 0.19, 2.05), target: SCNVector3(0, mid, 0), scale: Double(height) * 0.57)
try render("sprite-mechanics.jpg", size: CGSize(width: 1440, height: 980),
           eyePosition: SCNVector3(-1.15, minimum.y + 0.74, 2.95),
           target: SCNVector3(0, minimum.y + height * 0.30, 0), scale: Double(height) * 0.36)

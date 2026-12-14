// macOS / AVFoundation. Capture a preview from the released simulation video.
import AppKit
import AVFoundation

let video = AVURLAsset(url: URL(fileURLWithPath: CommandLine.arguments[1]))
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let frame = AVAssetImageGenerator(asset: video)
frame.appliesPreferredTrackTransform = true
frame.maximumSize = CGSize(width: 1600, height: 900)
let (image, _) = try await frame.image(at: CMTime(seconds: 4, preferredTimescale: 600))
let bitmap = NSBitmapImageRep(cgImage: image)
guard let jpeg = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.9])
else { throw CocoaError(.fileWriteUnknown) }
try jpeg.write(to: output)

const owner = 'https://github.com/TonyInvent/';

export const github = owner + 'open_sprite';
export const macMimicRepo = owner + 'MacMimic';
export const macGpcRepo = owner + 'mac-gpc';
export const macMimicRevision = 'a8ca0bfb685df4071aaafe864da0915ca70b5b75';
export const macMimicSource = macMimicRepo + '/blob/' + macMimicRevision + '/';
export const macMimicMedia = 'https://raw.githubusercontent.com/TonyInvent/MacMimic/' + macMimicRevision + '/';
export const macMimicVelocityRelease = macMimicRepo + '/releases/tag/opensprite-velocity-s49-it100000';
export const upstreamSuperMimicRepo = owner + 'OpenSprite-SuperMimic';
export const upstreamR1 = upstreamSuperMimicRepo + '/releases/tag/sprite-sm-walk-r1-20261119';
export const bomRepo = owner + 'open_sprite_BOM';
export const imuRepo = owner + 'OpenIMU';
export const runtimeRepo = owner + 'open_sprite_runtime';
export const rlRepo = owner + 'open_sprite_rl';

export const cadRepo = owner + 'sprite_humanoid_freecad';
const cadRevision = 'ec6eef442183b4b0393a5516b0839f1098b5351d';
export const cadSource = cadRepo + '/archive/' + cadRevision + '.zip';
export const cadFile = (filename: string) => cadRepo + '/blob/' + cadRevision + '/' + filename;
export const freecad = 'https://github.com/FreeCAD/FreeCAD/releases/tag/1.1.0';

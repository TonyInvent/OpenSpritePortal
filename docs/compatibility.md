---
title: Versions and compatibility
---

Match the model, policy and control contract by their published revisions. The same robot name or actuator count can cover materially different dynamics or observation history.

| Artifact | Compatibility and evidence |
| --- | --- |
| run002 model bundle | Versioned simulation MJCF + named 500 Hz profile. No policy included |
| G74 model3000 | Published historical waist asset (about 2.071 kg waist yaw link), 795-input actor and pinned runtime, supervised walking evidence |
| G74 model5999 | Separate research candidate with retained asset lineage |
| R1 upstream | Exact v5 asset and R1 contract. Simulated results and supervised hardware evidence |
| R1 MacMimic update 1800 | Separate ONNX and validation record. Published November 20 evaluation used MuJoCo |

[Simulation bundle](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/TRAINING_BUNDLE.json) · [G74 package](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/README.md) · [R1 model card](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/docs/SPRITE_SM_WALK_R1.md) · [Mac evaluation](https://github.com/TonyInvent/MacMimic/blob/b658a41b29bf34911cf3bc74e12943a788df806b/docs/opensprite.md).

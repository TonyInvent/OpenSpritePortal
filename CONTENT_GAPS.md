# Content gaps and conflicts

| Topic | Needed for publication or expansion |
| --- | --- |
| Mechanical reproduction | Native assembly and part CAD is public. Still needed: CAD-to-hardware revision mapping, verified assembly link resolution across platforms, CNC line-item BOM, manufacturing tolerances, printed-part and fastener specifications, torque specs and assembly photos. |
| Power and electrical | Validated pin-level drawings, confirmed battery interconnection and capacity, harness/connector pinouts and approved safety review |
| First power-on | Revision-specific commissioning approval, calibration worksheet, inspection photos and expected results |
| Overall specifications | Measured mass and test conditions for an identified build; do not substitute simulation link mass |
| OpenIMU | Confirm host compatibility and the exact board/firmware rev for each robot configuration. Full PCB manufacturing package not incorporated |
| Hardware pricing | Per-item dated quote or price history; the public BOM provides a dated snapshot, not individual refresh dates. A chip vendor link does not establish the carrier-board price |
| Gallery | Approved original robot photos, CAD exports, real-robot clips with experiment and policy metadata |
| 3D viewer | Deferred as allowed in the brief. Verify mesh license, coupled-joint semantics, joint order and motion limits before publishing joint controls |
| Hardware interchangeability | Qualify compute configurations separately. Hardware reports apply to the cited Jetson setup and exact actor |
| Additional releases | Review new upstream commits and experiments before adding any claims |

## Differences retained intentionally

- Published BOM USB-C ICM-45686 vs later Jetson OpenIMU CAN FD vs historical SPI ICM-45686. These describe separate revisions.
- Public G74 model3000 lineage has a waist yaw link near 2.071 kg; the recommended run002 model uses 3.7391 kg. This is an asset revision difference.
- The R1 upstream artifact and the MacMimic checkpoint have independent evaluation records. G74 model5999 and historical G60/V38 remain separate.
- Verify documentation-content licensing with the project owner before publishing new site-authored materials. Reused artifacts retain source terms.

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {BuildBanner, MotionMedia, ProductSite, RobotPhoto, useProductText} from '../components/ProductSite';
import MediaShowcase from '../components/MediaShowcase';
import project from '../../data/project.json';
import platforms from '../../data/motor-topology.json';
import {macMimicSource} from '../../data/links';

const discoPreview = 'policies/opensprite-disco-point/disco_point_preview.mp4';

export default function Robot() {
  const t = useProductText();
  useBrokenLinks().collectAnchor('movement');
  useBrokenLinks().collectAnchor('specifications');
  const hardwareVideo = useBaseUrl('/media/macmimic-hardware-trial.mp4');
  const hardwarePoster = useBaseUrl('/media/macmimic-hardware-trial.jpg');
  const mechanics = [
    ['MECH-01', 'mechanics', t('Legs and ankles', '腿部与踝部'), t('Two linked motors move each foot in pitch and roll.', '每个脚踝由两台电机联动，实现脚掌俯仰与横滚。')],
    ['MECH-02', 'pelvis', t('Torso and pelvis', '躯干与骨盆'), t('The waist joints connect the upper body to the pelvis.', '腰部关节将上半身与骨盆连接起来。')],
    ['MECH-03', 'assembly', t('Shoulders and arms', '肩部与手臂'), t('The shoulder assembly provides pitch, roll and yaw.', '肩部机构提供俯仰、横滚与偏航运动。')],
    ['MECH-04', 'neck', t('Head mechanism', '头部机构'), t('One actuator controls yaw. A linked pair produces pitch and roll.', '一台电机驱动偏航，另外两台电机联动实现俯仰与横滚。')],
  ] as const;
  const specs = [
    [t('Mechanical', '机械'), t('Height and actuated joints', '机身高度与驱动关节'), `${project.height} · ${project.actuators} ${t('joints', '个关节')}`],
    [t('Mechanical', '机械'), t('Coupled joints', '耦合机构'), t('Head and ankle pitch / roll', '头部与脚踝的俯仰／横滚')],
    [t('Electrical', '电气'), t('Motor communication', '电机通信'), `${platforms[0].buses} × CAN FD`],
    [t('Compute', '计算'), t('Documented platforms', '公开计算平台'), 'SpacemiT K3 CoM260 · NVIDIA Jetson Orin Nano Super'],
    [t('Sensing', '传感器'), t('Inertial measurement', '惯性测量'), t('OpenIMU uses the six-axis ICM-45686.', 'OpenIMU 使用六轴 ICM-45686。')],
    [t('Control', '控制与仿真'), t('Robot description and simulation', '模型文件与仿真'), 'URDF / MJCF · MuJoCo / Isaac Lab'],
  ];

  return <ProductSite title={t('Robot', '机器人')} route="robot">
    <section className="os-wrap os-product-intro">
      <div className="os-product-heading">
        <h1>{t('Meet OpenSprite', '认识 OpenSprite')}</h1>
        <div>
          <p className="os-lead">{t('A compact humanoid with exposed mechanisms, interchangeable compute configurations and a simulation model for control development.', '一台小型人形机器人，采用外露式机械结构，提供两套计算平台方案和用于控制开发的仿真模型。')}</p>
          <a className="os-text-link" href="#specifications">{t('View full specifications', '查看完整规格')}</a>
        </div>
      </div>
      <RobotPhoto mediaId="ROBOT-01" view="profile" ratio="wide" label={t('OpenSprite full view', 'OpenSprite 整机视图')} priority
        alt={t('Full-length three-quarter view of OpenSprite', 'OpenSprite 整机斜侧全身图')} />
    </section>

    <section id="movement" className="os-section os-band">
      <div className="os-wrap os-editorial os-robot-motion">
        <div>
          <h2>{t('Motion and capabilities', '运动与能力')}</h2>
          <p className="os-lead">{t('Supervised hardware trials covered forward and lateral walking. In a separate powered test, OpenSprite completed the Disco Point choreography and returned to standing.', '受监督的真机试验覆盖直行与横移。在独立的上电试验中，OpenSprite 完成了 Disco Point 动作并恢复站立。')}</p>
          <a className="os-text-link" href={macMimicSource + 'sim2real/evidence/disco-point-return10-powered-253.json'}>{t('Read the powered test record', '查看真机上电试验记录')}</a>
          <div><a className="os-text-link" href={macMimicSource + discoPreview}>{t('Watch the Disco Point simulation', '观看 Disco Point 仿真')}</a></div>
        </div>
        <MotionMedia mediaId="ROBOT-02" src={hardwareVideo} poster={hardwarePoster} placeholder={t('Robot motion video', '真机运动视频')}
          label={t('MacMimic · OpenSprite motion trial with a safety tether', 'MacMimic · 使用安全吊绳的 OpenSprite 真机运动试验')} />
      </div>
    </section>

    <section className="os-section os-wrap">
      <h2>{t('Mechanical design', '机械设计')}</h2>
      <div className="os-mechanical-gallery">
        {mechanics.map(([mediaId, view, title, text]) => <div key={view} className="os-mechanical-item">
          <RobotPhoto mediaId={mediaId} view={view} alt={title} label={title} />
          <div><h3>{title}</h3><p>{text}</p></div>
        </div>)}
      </div>
    </section>

    <section className="os-section os-band">
      <div className="os-wrap">
        <h2>{t('Motor communication', '电机通信架构')}</h2>
        <figure className="os-system">
          <ul className="os-system-flow" aria-label={t('Motor-control path in order', '电机控制链路')}>
            <li><strong>{t('Computing platform', '计算平台')}</strong>{platforms.map(platform => <span key={platform.page}>{platform.controller}</span>)}</li>
            <li><strong>{t('Communication interface', '通信接口')}</strong>{platforms.map(platform => <span key={platform.page}>{platform.adapter ? `Jetson · USB → ${platform.adapter}` : t('K3 · Onboard CAN FD', 'K3 · 板载 CAN FD')}</span>)}</li>
            <li><strong>{platforms[0].buses} × CAN FD</strong><span>{t('Motor buses', '电机总线')}</span></li>
            <li><strong>{platforms[0].motors} {t('motors', '台电机')}</strong><span>{t('Head, arms, waist and legs', '头部、手臂、腰部与双腿')}</span></li>
          </ul>
          <figcaption><Link className="os-text-link" to="/docs/hardware/#bus-topology">{t('View detailed hardware architecture', '查看详细硬件架构')}</Link></figcaption>
        </figure>
        <MediaShowcase mediaId="ELEC-01" label={t('Electronics detail photo', '电子硬件特写照片')} ratio="detail" figureClassName="os-electronics-media" />
      </div>
    </section>

    <section id="specifications" className="os-section os-wrap">
      <h2>{t('Technical specifications', '技术规格')}</h2>
      <p className="os-lead">{t('Published 31-joint platform and the two documented compute configurations.', '对应已公开的 31 关节平台与两套计算配置。')}</p>
      <table className="os-spec-table">
        <thead><tr><th scope="col">{t('Category', '类别')}</th><th scope="col">{t('Item', '项目')}</th><th scope="col">{t('Specification', '规格')}</th></tr></thead>
        <tbody>{specs.map(([category, item, value]) => <tr key={item}><td>{category}</td><th scope="row">{item}</th><td>{value}</td></tr>)}</tbody>
      </table>
      <Link className="os-text-link" to="/docs/compatibility/">{t('Check version compatibility', '核对版本兼容性')}</Link>
    </section>

    <BuildBanner id="start-building" title={t('Start building', '开始复现')}>
      <div className="os-actions">
        <Link className="os-button" to="/docs/build/">{t('Build guide', '复现指南')}</Link>
        <Link className="os-button os-button-quiet" to="/docs/bom/">BOM</Link>
        <Link className="os-button os-button-quiet" to="/open-hardware/">{t('Open hardware', '开放硬件')}</Link>
      </div>
    </BuildBanner>
  </ProductSite>;
}

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {BuildBanner, MotionMedia, ProductSite, RobotPhoto, Specs, useProductText} from '../components/ProductSite';
import MediaShowcase from '../components/MediaShowcase';
import {macMimicRepo, xsomaRepo, xsomaSimulation} from '../../data/links';

export default function Home() {
  const t = useProductText();
  useBrokenLinks().collectAnchor('action');
  useBrokenLinks().collectAnchor('supermimic');
  useBrokenLinks().collectAnchor('macmimic');
  const anklePreview = useBaseUrl('/media/sprite-freecad-ankle-assembly.png');
  const hardwareVideo = useBaseUrl('/media/xsoma-opensprite-hardware.mp4');
  const hardwarePoster = useBaseUrl('/media/xsoma-opensprite-hardware.webp');
  const values = [
    [t('Editable hardware', '可编辑硬件'), t('Use the original FreeCAD files to change parts or redesign how they fit together.', '从原生 FreeCAD 工程出发，修改零件或重新设计装配结构。')],
    [t('Build it yourself', '自主采购与复现'), t('Use the interactive BOM, CAD and electrical diagrams to source parts and plan your build.', '结合交互式 BOM、机械工程和电气图，自主采购零件并规划装配。')],
    [t('Open software', '开放软件'), t('Build on the published robot models, control software, simulation and training code.', '基于公开的机器人模型、控制软件、仿真环境和训练代码继续开发。')],
  ];

  return <ProductSite title="OpenSprite" route="">
    <section className="os-home-hero">
      <div className="os-wrap">
        <div className="os-home-hero-layout">
          <div className="os-hero-copy">
            <p className="os-kicker">{t('Open humanoid platform', '开源人形机器人平台')}</p>
            <h1 className="os-hero-statement">
              <span>{t('Built to be open.', '为开放而生。')}</span>
              <span>{t('Designed to be yours.', '为创造而设计。')}</span>
            </h1>
            <p className="os-lead">{t('An open humanoid robotics platform you can build, modify, and extend.', '一个可以自主构建、修改和拓展的开源人形机器人平台。')}</p>
            <div className="os-actions">
              <Link className="os-button" to="/docs/build/">{t('Start Building', '开始复现')} <span aria-hidden="true">↗</span></Link>
              <Link className="os-button os-button-quiet" to="/robot/">{t('Explore OpenSprite', '认识 OpenSprite')}</Link>
            </div>
          </div>
          <RobotPhoto mediaId="HERO-01" view="front" ratio="hero" priority label={t('Hero image', '整机主视觉')}
            alt={t('Full-length photograph of OpenSprite with its exposed mechanical structure', 'OpenSprite 整机全身照，可见外露的机械结构')} />
        </div>
        <div className="os-hero-specs">
          <Specs />
          <Link className="os-text-link" to="/robot/#specifications">{t('View full specifications', '查看完整规格')}</Link>
        </div>
      </div>
    </section>

    <section id="action" className="os-section os-section-feature os-band">
      <div className="os-wrap">
        <div className="os-section-heading os-centered">
          <h2>{t('See it in action', '看看它如何运动')}</h2>
          <p className="os-lead">{t('Watch OpenSprite v5 walk with coordinated arm swing in a supervised trial using the XSoma locomotion policy.', '观看 OpenSprite v5 在受监督的真机试验中使用 XSoma 步行策略，展示双臂随步伐协调摆动。')}</p>
        </div>
        <div className="os-main-motion">
          <MotionMedia mediaId="HOME-02" src={hardwareVideo} poster={hardwarePoster} placeholder={t('Robot motion video', '真机运动视频')}
            label={t('XSoma for OpenSprite v5 · Supervised hardware demonstration', 'OpenSprite v5 × XSoma · 受监督真机演示')} />
          <div className="os-inline-links">
            <a className="os-text-link" href={xsomaRepo}>{t('Explore the XSoma policy on GitHub', '在 GitHub 查看 XSoma 策略')}</a>
            <Link className="os-text-link" to="/docs/gallery/">{t('Read the hardware trial records', '查看真机试验记录')}</Link>
          </div>
        </div>
      </div>
    </section>

    <section id="why" className="os-section os-wrap">
      <p className="os-kicker">{t('Why OpenSprite?', '为什么选择 OpenSprite？')}</p>
      <h2>{t('Open beyond software', '开放的不只是代码')}</h2>
      <ul className="os-why-list">
        {values.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </section>

    <section className="os-section os-band">
      <div className="os-wrap">
        <div className="os-section-heading os-editorial">
          <h2>{t('Designed to be modified', '为二次设计而开放')}</h2>
          <div>
            <p className="os-lead">{t('Compare the FreeCAD ankle assembly with the linkage on the robot. Start with an editable part, adapt it to your design and check how it fits in the assembly.', '将 FreeCAD 踝部装配图与真机连杆对照。你可以修改原始零件，再放回总装验证配合。')}</p>
            <Link className="os-text-link" to="/open-hardware/">{t('Explore open hardware', '查看开放硬件')}</Link>
          </div>
        </div>
        <div className="os-design-media">
          <MediaShowcase mediaId="CAD-01" label={t('FreeCAD ankle assembly', 'FreeCAD 踝部装配')} ratio="detail" tone="drawing"
            caption={t('Ankle assembly in FreeCAD', 'FreeCAD 踝部装配')}
            image={{src: anklePreview, width: 437, height: 729, alt: t('FreeCAD ankle assembly showing both pushrods and the foot', 'FreeCAD 踝部装配图，可见两根推杆与脚掌')}} />
          <RobotPhoto mediaId="MECH-01" view="mechanics" label={t('Machined component', '真实加工零件')}
            alt={t('Machined ankle linkage installed on the robot', '装在真机上的踝部连杆')}
            caption={t('Linkage on the robot', '真机上的踝部连杆')} />
          <MediaShowcase mediaId="CAD-DEMO-01" label={t('FreeCAD editing video', 'FreeCAD 修改演示视频')} ratio="video" />
        </div>
      </div>
    </section>

    <section id="macmimic" className="os-section os-wrap os-section-feature">
      <div className="os-section-heading">
        <span id="supermimic" className="os-legacy-anchor" />
        <p className="os-kicker">XSoma · MacMimic</p>
        <h2>{t('From simulation to real-world motion', '从仿真训练到真实运动')}</h2>
        <p className="os-lead">{t('XSoma brings coordinated arm swing to OpenSprite v5. This MuJoCo replay shows the walking policy on uneven ground. MacMimic provides the robot model and runtime used by XSoma and supports motion policy training on Apple silicon.', 'XSoma 让 OpenSprite v5 的双臂随步伐协调摆动。这段 MuJoCo 回放展示了机器人在不平地面上的步行。MacMimic 为 XSoma 提供机器人模型与运行环境，也支持在 Apple 芯片上训练运动策略。')}</p>
        <div className="os-actions">
          <a className="os-button" href={xsomaRepo}>{t('Explore XSoma', '探索 XSoma')}</a>
          <a className="os-button os-button-quiet" href={macMimicRepo}>MacMimic</a>
          <Link className="os-button os-button-quiet" to="/docs/macmimic/">{t('Technical documentation', '技术文档')}</Link>
        </div>
      </div>
      <div className="os-motion-pair">
        <MotionMedia mediaId="MOTION-SIM-01" src={xsomaSimulation.video} poster={xsomaSimulation.poster} source={xsomaSimulation.source}
          placeholder={t('XSoma simulation video', 'XSoma 仿真视频')}
          label={t('XSoma · MuJoCo simulation · Walking on uneven ground', 'XSoma · MuJoCo 仿真 · 不平地面步行')} />
      </div>
      <div className="os-inline-links">
        <a className="os-text-link" href="#action">{t('Watch the XSoma hardware demonstration', '观看 XSoma 真机演示')}</a>
      </div>
    </section>

    <BuildBanner id="build" title={t('Build your own OpenSprite', '构建属于你的 OpenSprite')}>
      <div className="os-actions">
        <Link className="os-button" to="/docs/build/">{t('Start Building', '开始复现')}</Link>
        <Link className="os-button os-button-quiet" to="/docs/simulation/">{t('Run simulation', '运行仿真')}</Link>
      </div>
    </BuildBanner>
  </ProductSite>;
}

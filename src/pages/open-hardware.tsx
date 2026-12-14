import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {AssemblyImage} from '../components/OpenHardware';
import {BuildBanner, ProductSite, RobotPhoto, useProductText} from '../components/ProductSite';
import MediaShowcase from '../components/MediaShowcase';
import {cadFile, cadRepo, cadSource, freecad} from '../../data/links';

export default function OpenHardware() {
  const t = useProductText();
  const media = useBaseUrl('/media/');
  const ankleViews = [
    {
      id: 'CAD-03',
      image: 'sprite-freecad-ankle-assembly-open',
      file: '02-LEG-LEFT.FCStd',
      title: t('Left parallel ankle assembly · Cover hidden', '左腿并联踝关节装配 · 隐藏外罩'),
      alt: t('Left shin and foot assembly showing both ankle motor cranks, pushrods and the universal joint', '左腿小腿与脚掌装配，可见两个踝部电机输出曲柄、推杆和万向节'),
      width: 1200,
      height: 850,
    },
    {
      id: 'CAD-04',
      image: 'sprite-freecad-ankle-output-crank',
      file: '04-ANKLE-MOTOR-OUT.FCStd',
      title: t('Ankle motor output crank', '踝部电机输出曲柄'),
      alt: t('Ankle motor output crank with a round mounting flange and an offset linkage mount', '踝部电机输出曲柄，带圆形安装法兰和偏置连杆安装孔'),
      width: 600,
      height: 425,
    },
    {
      id: 'CAD-05',
      image: 'sprite-freecad-ankle-joint-bracket',
      file: '04-LEG-LINK-4-LEFT-D.FCStd',
      title: t('Shin-side universal-joint bracket', '小腿侧万向节支架'),
      alt: t('Shin-side bracket with a mounting plate and two bored lugs for the universal joint', '小腿侧万向节支架，带安装板和两个带轴孔的支耳'),
      width: 600,
      height: 425,
    },
  ] as const;
  const formats = [
    ['STL', t('Triangle meshes for visualization or fabrication workflows.', '三角网格，适合可视化和部分制造流程。')],
    ['STEP', t('Solid geometry for CAD exchange and further editing. Exports usually omit feature history.', '可交换、可继续编辑的实体几何。导出时通常不保留原始建模历史。')],
    ['FreeCAD · FCStd', t('Access the sketches, constraints, features and assembly links saved in the original file.', '查看原始工程中保留的草图、约束、建模特征和装配引用。')],
  ];
  const process = [
    [t('Open CAD', '打开设计'), t('Open the linked assembly in FreeCAD.', '在 FreeCAD 中打开关联总装。')],
    [t('Modify design', '修改设计'), t('Edit a part and check its fit.', '修改零件并检查配合。')],
    [t('Manufacture', '加工制造'), t('Export geometry and specify materials and tolerances.', '导出几何并确认材料与公差。')],
    [t('Assemble', '装配'), t('Use the assembly model, BOM and electrical drawings.', '结合总装、BOM 和电气图装配。')],
    [t('Validate', '验证'), t('Check clearances, joint movement and the applicable commissioning procedure.', '核对间隙、关节运动以及适用的调试流程。')],
  ];

  return <ProductSite title={t('Open Hardware', '开放硬件')} route="open-hardware">
    <section className="os-wrap os-cad-intro">
      <div>
        <p className="os-kicker">{t('Open Hardware', '开放硬件')}</p>
        <h1>{t('Open by design', '开放，')}<span className="os-keep-together">{t('', '从设计开始')}</span></h1>
        <p className="os-lead">{t('Start with the native assembly and parts. See how the robot fits together, then change the design in FreeCAD, a free and open-source CAD tool.', '从原生总装和零件出发，查看结构如何配合，再用免费开源的 FreeCAD 修改设计。')}</p>
        <div className="os-actions"><a className="os-button" href={cadSource}>{t('Download FreeCAD Source', '下载 FreeCAD 源文件')} <span aria-hidden="true">↓</span></a></div>
      </div>
      <AssemblyImage priority />
    </section>

    <section id="editable-design" className="os-section os-band">
      <div className="os-wrap os-split os-cad-part-layout">
        <div>
          <h2>{t('From geometry to editable design', '从几何模型到可编辑设计')}</h2>
          <p className="os-lead">{t('Two motor cranks and pushrods work together to move the foot in pitch and roll. Open the FreeCAD files to inspect the mounting holes, pockets and fillets, then check how the parts fit in the assembly.', '两个电机输出曲柄通过推杆联动，让脚掌实现俯仰与横滚。打开 FreeCAD 源文件，可以检查安装孔、凹槽和圆角，再回到装配中查看零件配合。')}</p>
          <dl className="os-format-summary">
            {formats.map(([format, description]) => <div key={format}><dt>{format}</dt><dd>{description}</dd></div>)}
          </dl>
          <Link className="os-text-link" to="/docs/mechanical/#freecad-source">{t('Read the CAD file guide', '查看 CAD 文件指南')}</Link>
        </div>
        <div className="os-cad-part-gallery">
          {ankleViews.map(({id, image, file, title, alt, width, height}) => <MediaShowcase key={file} mediaId={id}
            label={title} caption={title} ratio="detail" tone="drawing" captionOnAssetOnly
            credit={{url: cadFile(file), label: file}}
            image={{src: media + image + '.webp', width, height, alt}} />)}
        </div>
      </div>
    </section>

    <section className="os-section os-wrap">
      <h2>{t('Modify, manufacture and build', '从修改设计到实物验证')}</h2>
      <div className="os-design-media os-build-media">
        <MediaShowcase mediaId="PART-01" label={t('Manufactured part', '实物加工零件')} ratio="detail" />
        <RobotPhoto mediaId="MECH-03" view="assembly" label={t('Workshop assembly', '工位装配实拍')}
          alt={t('Physical upper-body assembly with shoulder drives and wiring', '上半身装配实拍，可见肩部驱动和线束')}
          caption={t('Assembled upper body in the workshop', '工作现场的上半身装配实拍')} />
        <MediaShowcase mediaId="CAD-DEMO-01" label={t('FreeCAD editing video', 'FreeCAD 修改演示视频')} ratio="video" />
      </div>
      <ol className="os-build-flow">
        {process.map(([step, description]) => <li key={step}><h3>{step}</h3><p>{description}</p></li>)}
      </ol>
    </section>

    <section className="os-section os-band">
      <div className="os-wrap os-editorial">
        <h2>{t('Make it your own', '按自己的需求改造')}</h2>
        <div>
          <p className="os-lead">{t('Possible extensions include a custom sensor mount, a revised actuator bracket or your own end effector.', '可以尝试定制传感器支架、调整电机安装结构，或设计自己的末端执行器。')}</p>
          <p className="os-supplement">{t('The documented shoulder actuator upgrade is an example of how a hardware change carries through to the robot model and control software.', '已有记录的肩部电机升级，展示了硬件改动如何影响机器人模型和控制软件。')}</p>
          <Link className="os-text-link" to="/docs/mechanical/#shoulder-revision">{t('Read the shoulder revision', '查看肩部修订记录')}</Link>
        </div>
      </div>
    </section>

    <BuildBanner id="source" title={t('Get the source', '获取设计源文件')}>
      <div className="os-actions">
        <a className="os-button" href={cadSource}>{t('Download FreeCAD source', '下载 FreeCAD 源文件')}</a>
        <a className="os-button os-button-quiet" href={cadRepo}>{t('View GitHub repository', '查看 GitHub 仓库')}</a>
        <Link className="os-button os-button-quiet" to="/docs/bom/">{t('View BOM', '查看 BOM')}</Link>
        <Link className="os-button os-button-quiet" to="/docs/build/">{t('Build documentation', '复现文档')}</Link>
      </div>
      <div className="os-source-terms">
        <a className="os-text-link" href={cadFile('LICENSE')}>{t('Hardware license', '硬件许可证')} · CERN-OHL-S-2.0</a>
        <a className="os-text-link" href={freecad}>{t('Get FreeCAD 1.1', '获取 FreeCAD 1.1')}</a>
      </div>
    </BuildBanner>
  </ProductSite>;
}

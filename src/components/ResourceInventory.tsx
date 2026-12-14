import Link from '@docusaurus/Link';
import {cadFile, cadRepo, cadSource, github, macMimicVelocityRelease, macMimicRepo as mimic, macMimicSource, bomRepo as bom, imuRepo as imu, runtimeRepo as runtime, rlRepo as rl} from '../../data/links';
import {useProductText} from './ProductSite';

const terms = macMimicSource + 'THIRD_PARTY_NOTICES.md';
const g74 = rl + '/tree/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000';

type Resource = {
  title: string;
  availability: string;
  status: string;
  editable: string;
  formats: string;
  repositories: string[];
  license: string;
  access: string;
  extra?: [string, string];
};

export default function ResourceInventory() {
  const t = useProductText();
  const published = t('Public', '已公开');
  const partial = t('Partially public', '部分公开');
  const cern = 'CERN-OHL-S-2.0';
  const agpl = 'AGPL-3.0';
  const resources: Resource[] = [
    {
      title: t('Mechanical CAD', '机械 CAD'), availability: published,
      status: t('Full robot assembly, subassemblies and parts. The feature history retained varies by file.', '已发布整机总装、子装配与零件。各文件保留的建模历史有所不同。'),
      editable: t('Yes. Native FreeCAD parts and linked assemblies.', '有。原生 FreeCAD 零件与关联装配。'),
      formats: 'FCStd', repositories: [cadRepo], license: cern, access: cadSource,
      extra: [t('CAD license', 'CAD 许可证'), cadFile('LICENSE')],
    },
    {
      title: t('Manufacturing files', '制造文件'), availability: t('CAD and meshes public', 'CAD 与网格已公开'),
      status: t('Use suitable STL meshes for 3D printing after checking units and printability. For CNC machining, export STEP from the native FreeCAD model and document critical tolerances, threads and surface finish as needed.', '确认单位和可打印性后，适合的 STL 网格可用于 3D 打印。CNC 加工可从原生 FreeCAD 工程导出 STEP，并按需标注关键公差、螺纹和表面要求。'),
      editable: t('Native designs are editable. STL contains mesh geometry.', '原生设计可编辑。STL 提供网格几何。'),
      formats: 'FCStd, STL', repositories: [cadRepo, github], license: t('CERN-OHL-S-2.0 for CAD. AGPL-3.0 in the robot-model repository.', 'CAD 使用 CERN-OHL-S-2.0。机器人模型仓库使用 AGPL-3.0。'),
      access: '/open-hardware/',
    },
    {
      title: t('Bill of materials', '物料清单'), availability: published,
      status: t('Interactive electronics and motor BOM with sourcing and two compute options. The structural BOM lists CNC parts, plates, standard parts and linkages for one robot.', '交互式电子与电机 BOM 提供采购入口和两种计算平台。单台结构 BOM 列出 CNC 件、板件、标准件与连杆。'),
      editable: t('Yes. Published HTML source and embedded data.', '有。公开 HTML 源码及内嵌数据。'),
      formats: 'HTML, JavaScript, XLSX', repositories: [bom], license: t('CERN-OHL-S-2.0 in the electronics BOM repository.', '电子物料表仓库使用 CERN-OHL-S-2.0。'), access: '/docs/bom/',
      extra: [t('Structural BOM', '单台结构 BOM'), '/docs/mechanical/#structural-bom'],
    },
    {
      title: t('Electronic hardware', '电子硬件'), availability: partial,
      status: t('Public wiring topology, motor map and OpenIMU enclosure files. The reviewed repositories did not provide a complete electronics fabrication package.', '公开了接线拓扑、电机位置图和 OpenIMU 外壳工程。已核查的仓库未提供完整的电子制造文件包。'),
      editable: t('Wiring diagrams and enclosure CAD. Native PCB design was not found.', '有接线图和外壳 CAD。未找到原生 PCB 工程。'),
      formats: 'HTML, FCStd', repositories: [bom, imu], license: t('CERN-OHL-S-2.0 in BOM. AGPL-3.0 in OpenIMU. Vendor components have their own terms.', 'BOM 仓库使用 CERN-OHL-S-2.0，OpenIMU 仓库使用 AGPL-3.0，供应商组件适用各自条款。'),
      access: '/docs/electrical/',
    },
    {
      title: t('Firmware', '嵌入式固件'), availability: partial,
      status: t('OpenIMU embedded source and build configuration are public. The motor and adapter firmware are vendor components.', 'OpenIMU 固件源码与构建配置已公开。电机和转换器固件由供应商提供。'),
      editable: t('Yes for OpenIMU firmware and its CubeMX configuration.', '有。OpenIMU 固件及 CubeMX 配置可编辑。'),
      formats: 'C, headers, IOC, CMake', repositories: [imu], license: t('AGPL-3.0 for project code. STM32 dependencies carry their own notices.', '项目代码使用 AGPL-3.0，STM32 依赖适用各自的许可声明。'),
      access: '/docs/openimu/',
    },
    {
      title: t('Robot description', '机器人描述'), availability: published,
      status: t('Versioned robot definitions and meshes. Match the bundle to the intended simulation or policy.', '提供按版本发布的机器人描述与网格，使用时请与对应仿真或策略配套。'),
      editable: t('Yes for URDF and MJCF. The original mechanical designs are in the CAD repository.', 'URDF、MJCF 可编辑。原始机械设计见 CAD 仓库。'),
      formats: 'URDF, MJCF, STL, JSON', repositories: [github], license: agpl, access: github + '/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/TRAINING_BUNDLE.json',
    },
    {
      title: t('Simulation', '仿真'), availability: published,
      status: t('Public MuJoCo workflows and Isaac training integration. Follow the setup for your chosen robot and controller revision.', '已公开 MuJoCo 工作流和 Isaac 训练集成。请按所选机器人和控制器版本配置。'),
      editable: t('Yes. Model, runner code and configuration are available.', '有。提供模型、运行代码和配置。'),
      formats: 'MJCF, Python, YAML, JSON', repositories: [github, runtime, rl], license: t('AGPL-3.0 for project code. MuJoCo and Isaac have separate terms.', '项目代码使用 AGPL-3.0。MuJoCo 与 Isaac 分别适用各自条款。'),
      access: '/docs/simulation/',
    },
    {
      title: t('Reinforcement learning', '强化学习'), availability: published,
      status: t('Public training workflows and configurations. Reproduction of a specific experiment depends on its model and training inputs.', '训练流程与配置已公开。复现实验需使用对应的模型和训练输入。'),
      editable: t('Yes. Training code and configurations.', '有。训练代码和配置可编辑。'),
      formats: 'Python, YAML', repositories: [rl], license: t('AGPL-3.0 for project code. Check the provenance of motion data separately.', '项目代码使用 AGPL-3.0。动作数据需按其来源另行核对。'),
      access: '/docs/rl/',
    },
    {
      title: t('Pretrained policies', '预训练策略'), availability: published,
      status: t('Selected G74 and MacMimic policies are public. Reuse each within its documented model and test setup.', '已公开部分 G74 与 MacMimic 策略。各策略有对应的机器人模型和测试设置。'),
      editable: t('Released model artifacts. Training code and data access are documented separately.', '公开的是训练产物。训练代码与数据的访问方式分别说明。'),
      formats: 'PT, ONNX, JSON', repositories: [rl, mimic], license: t('Check each release and its data and asset terms.', '请核对各发布版本和对应的数据与资产条款。'),
      access: macMimicVelocityRelease, extra: [t('G74 checkpoint and ONNX', 'G74 检查点与 ONNX'), g74],
    },
    {
      title: t('Research projects', '研究项目'), availability: partial,
      status: t('MacMimic publishes code, configurations, reports and selected policies. Some motion inputs must be acquired separately.', 'MacMimic 公开了代码、配置、报告和部分策略。部分动作输入需另行获取。'),
      editable: t('Yes for project code and configurations. Input availability varies.', '有。项目代码与配置可编辑，训练输入的开放范围各有不同。'),
      formats: 'Python, YAML, JSON, Markdown', repositories: [mimic], license: t('AGPL-3.0 for source. Motion data and third-party assets have separate terms.', '源码使用 AGPL-3.0。动作数据及第三方资产适用各自条款。'),
      access: '/docs/macmimic/', extra: [t('Data and asset terms', '数据与资产许可'), terms],
    },
    {
      title: t('Assembly documentation', '装配文档'), availability: partial,
      status: t('Public assembly CAD, sourcing guide and electrical references. A complete step-by-step assembly manual with torque specifications was not found.', '公开了装配 CAD、采购指南与电气资料。尚未找到含紧固扭矩的完整逐步装配手册。'),
      editable: t('Yes for the assembly model and published documentation.', '有。装配模型与已发布的文档可编辑。'),
      formats: 'FCStd, Markdown, HTML', repositories: [cadRepo, github, bom], license: t('CERN-OHL-S-2.0 for CAD and BOM. AGPL-3.0 in the robot repository.', 'CAD 和 BOM 使用 CERN-OHL-S-2.0，机器人仓库使用 AGPL-3.0。'),
      access: '/docs/build/',
    },
  ];

  return <section className="os-resources" aria-label={t('Resource availability', '资源开放情况')}>
      {resources.map(resource => <details key={resource.title} className="os-resource">
        <summary><span>{resource.title}</span><span className="os-resource-status">{resource.availability}</span></summary>
        <div className="os-resource-content">
          <p>{resource.status}</p>
          <dl>
            <div><dt>{t('Editable source', '可编辑源文件')}</dt><dd>{resource.editable}</dd></div>
            <div><dt>{t('Formats', '格式')}</dt><dd>{resource.formats}</dd></div>
            <div><dt>{t('GitHub repositories', 'GitHub 仓库')}</dt><dd>{resource.repositories.map(url => <a href={url} key={url}>{url.split('/').at(-1)}</a>)}</dd></div>
            <div><dt>{t('License', '许可证')}</dt><dd>{resource.license}</dd></div>
          </dl>
          <div className="os-resource-links">
            <Link className="os-text-link" to={resource.access}>{resource.access === cadSource ? t('Download CAD source', '下载 CAD 源文件') : t('Open resource', '打开资源')}</Link>
            {resource.extra && <Link className="os-text-link" to={resource.extra[1]}>{resource.extra[0]}</Link>}
          </div>
        </div>
      </details>)}
    </section>;
}

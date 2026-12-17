import Link from '@docusaurus/Link';
import {ProductSite, useProductText} from '../components/ProductSite';
import {bomRepo, cadRepo, github, imuRepo, macMimicRepo, rlRepo, runtimeRepo, upstreamSuperMimicRepo, xsomaRepo} from '../../data/links';

export default function RepositoriesPage() {
  const t = useProductText();
  const title = t('GitHub repositories', 'GitHub 仓库');
  const groups = [
    {
      title: t('Mechanical design and hardware', '机械设计与硬件'),
      repos: [
        [cadRepo, t('Editable FreeCAD assemblies and mechanical parts.', '可编辑的 FreeCAD 整机装配、子装配和机械零件。')],
        [bomRepo, t('Electronics BOM, motor positions and CAN FD diagrams.', '电子物料表、电机位置图和 CAN FD 通信拓扑。')],
        [imuRepo, t('OpenIMU firmware, host tools and enclosure files.', 'OpenIMU 固件、主机工具和外壳设计文件。')],
      ],
    },
    {
      title: t('Robot models and control', '机器人模型与控制'),
      repos: [
        [github, t('Robot description files, meshes and MuJoCo scenes.', '机器人 URDF、网格模型和 MuJoCo 场景。')],
        [runtimeRepo, t('Hardware control, motor mapping and deployment tools.', '真机控制、电机映射与部署工具。')],
      ],
    },
    {
      title: t('Training and research', '训练与研究'),
      repos: [
        [xsomaRepo, t('OpenSprite v5 locomotion with arm swing, MuJoCo replays and Jetson trial records.', 'OpenSprite v5 摆臂步行策略、MuJoCo 回放和 Jetson 真机试验记录。')],
        [macMimicRepo, t('Motion learning on Apple silicon and OpenSprite deployment examples.', 'Apple 芯片上的动作学习，以及 OpenSprite 部署示例。')],
        [rlRepo, t('Reinforcement learning code, training configurations and policy checkpoints.', '强化学习代码、训练配置和策略检查点。')],
        [upstreamSuperMimicRepo, t('Earlier OpenSprite motion tracking and velocity-control experiments, including the R1 release.', '早期 OpenSprite 动作跟踪与速度控制实验，含 R1 发布记录。')],
      ],
    },
  ];

  return <ProductSite title={title} route="repositories">
    <div className="os-wrap os-section">
      <div className="os-section-heading">
        <h1>{title}</h1>
        <p className="os-lead">{t('Find the repository for what you want to build, simulate or develop.', '按用途查找构建、仿真或二次开发所需的仓库。')}</p>
      </div>
      {groups.map(group => <section className="os-repo-group" key={group.title}>
        <h2>{group.title}</h2>
        <ul className="os-why-list os-repo-list">
          {group.repos.map(([url, description]) => <li key={url}>
            <h3><a href={url}>{url.split('/').at(-1)} <span aria-hidden="true">↗</span></a></h3>
            <p>{description}</p>
          </li>)}
        </ul>
      </section>)}
      <Link className="os-text-link" to="/docs/downloads/#resource-inventory">{t('View file downloads and licenses', '查看文件下载与许可证')}</Link>
    </div>
  </ProductSite>;
}

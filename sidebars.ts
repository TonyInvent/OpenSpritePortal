import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  technical: [
    {type: 'category', label: 'Getting Started', items: ['overview', 'start'], collapsed: false},
    {type: 'category', label: 'Hardware', items: ['hardware', 'mechanical', 'motor-location-map', 'electrical', 'bom']},
    {type: 'category', label: 'Build Your Robot', items: ['build']},
    {type: 'category', label: 'Software & Control', items: ['openimu', 'runtime']},
    {type: 'category', label: 'Simulation & Training', items: ['simulation', 'rl']},
    {type: 'category', label: 'MacMimic', items: ['supermimic']},
    {type: 'category', label: 'Deployment & Validation', items: ['compatibility', 'gallery']},
    {type: 'category', label: 'Resources', items: ['downloads', 'community']},
  ],
};
export default sidebars;

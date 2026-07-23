import React from 'react';
import { BoxIcon, PaletteIcon, ImageIcon, FolderIcon } from '../icons/SvgIcons';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const CategoryTree: React.FC = () => {
  const { activeFilters, setCategory } = useWorkspaceStore();

  const categories = [
    {
      id: 'model',
      name: '3D 模型',
      count: '6,432',
      icon: <BoxIcon size={14} color="#3b82f6" />,
      children: [
        { name: '建筑', count: '1,246' },
        { name: '家具', count: '1,053' },
        { name: '道具', count: '2,153' },
        { name: '车辆', count: '542' },
        { name: '人物', count: '1,438' },
      ],
    },
    {
      id: 'material',
      name: '贴图材质',
      count: '8,653',
      icon: <PaletteIcon size={14} color="#10b981" />,
      children: [
        { name: 'PBR 材质', count: '3,254' },
        { name: '纹理贴图', count: '5,399' },
      ],
    },
    {
      id: 'image',
      name: '图片素材',
      count: '9,447',
      icon: <ImageIcon size={14} color="#8b5cf6" />,
      children: [
        { name: 'HDRI', count: '1,246' },
        { name: '场景图', count: '4,325' },
        { name: '参考图', count: '3,876' },
      ],
    },
  ];

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">
        <span>分类</span>
      </div>
      {categories.map((cat) => (
        <div key={cat.id}>
          <div
            className={`nav-item ${activeFilters.category === cat.id && !activeFilters.subCategory ? 'active' : ''}`}
            onClick={() => setCategory(cat.id as any)}
          >
            <div className="nav-item-left">
              <span style={{ display: 'flex', alignItems: 'center' }}>{cat.icon}</span>
              <span>{cat.name}</span>
            </div>
            <span className="nav-item-count">{cat.count}</span>
          </div>

          {cat.children.map((sub) => (
            <div
              key={sub.name}
              className={`nav-item category-subitem ${
                activeFilters.category === cat.id && activeFilters.subCategory === sub.name ? 'active' : ''
              }`}
              onClick={() => setCategory(cat.id as any, sub.name)}
            >
              <div className="nav-item-left">
                <FolderIcon size={12} color="#64748b" />
                <span>{sub.name}</span>
              </div>
              <span className="nav-item-count">{sub.count}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

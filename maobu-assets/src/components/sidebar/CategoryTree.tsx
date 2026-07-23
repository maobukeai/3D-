import React from 'react';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const CategoryTree: React.FC = () => {
  const { activeFilters, setCategory } = useWorkspaceStore();

  const categories = [
    {
      id: 'model',
      name: '3D 模型',
      count: '6,432',
      icon: '📦',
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
      icon: '🎨',
      children: [
        { name: 'PBR 材质', count: '3,254' },
        { name: '纹理贴图', count: '5,399' },
      ],
    },
    {
      id: 'image',
      name: '图片素材',
      count: '9,447',
      icon: '🖼',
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
        <span>^</span>
      </div>
      {categories.map((cat) => (
        <div key={cat.id}>
          <div
            className={`nav-item ${activeFilters.category === cat.id && !activeFilters.subCategory ? 'active' : ''}`}
            onClick={() => setCategory(cat.id as any)}
          >
            <div className="nav-item-left">
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </div>
            <span className="nav-item-count">{cat.count}</span>
          </div>

          {/* 子级分类树 */}
          {cat.children.map((sub) => (
            <div
              key={sub.name}
              className={`nav-item category-subitem ${
                activeFilters.category === cat.id && activeFilters.subCategory === sub.name ? 'active' : ''
              }`}
              onClick={() => setCategory(cat.id as any, sub.name)}
            >
              <div className="nav-item-left">
                <span>📁</span>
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

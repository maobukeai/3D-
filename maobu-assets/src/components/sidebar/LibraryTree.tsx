import React from 'react';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const LibraryTree: React.FC = () => {
  const { activeFilters, setLibrary } = useWorkspaceStore();

  const libraries = [
    { id: 'all', name: '全部素材', count: '24,532', icon: '✦' },
    { id: 'recent', name: '最近使用', count: '256', icon: '🕒' },
    { id: 'favorites', name: '收藏夹', count: '128', icon: '⭐' },
    { id: 'trash', name: '回收站', count: '36', icon: '🗑' },
  ];

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">
        <span>资源库</span>
        <span>^</span>
      </div>
      {libraries.map((lib) => (
        <div
          key={lib.id}
          className={`nav-item ${activeFilters.libraryId === lib.id ? 'active' : ''}`}
          onClick={() => setLibrary(lib.id)}
        >
          <div className="nav-item-left">
            <span>{lib.icon}</span>
            <span>{lib.name}</span>
          </div>
          <span className="nav-item-count">{lib.count}</span>
        </div>
      ))}
    </div>
  );
};

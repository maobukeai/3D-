import React from 'react';
import { SearchIcon } from '../icons/SvgIcons';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const GlobalSearch: React.FC = () => {
  const { activeFilters, setSearchQuery } = useWorkspaceStore();

  return (
    <div className="global-search-bar">
      <span className="search-icon">
        <SearchIcon size={14} color="#64748b" />
      </span>
      <input
        type="text"
        className="global-search-input"
        placeholder="搜索模型 / 贴图 / 图片 (Ctrl+K)"
        value={activeFilters.searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <span className="search-shortcut">Ctrl+K</span>
    </div>
  );
};

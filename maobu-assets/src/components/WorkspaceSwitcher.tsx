/**
 * 工作区切换器 - Apple 风格分段控制器
 */
import React from 'react';
import { useWorkspaceStore } from '../stores/workspaceStore';
import type { AssetType } from '../types/core';

interface WorkspaceTab {
  id: AssetType | 'all';
  label: string;
  icon: string;
}

const WORKSPACE_TABS: WorkspaceTab[] = [
  { id: 'all', label: '全部', icon: '◈' },
  { id: 'model', label: '模型', icon: '📦' },
  { id: 'material', label: '材质', icon: '🎨' },
  { id: 'image', label: '图片', icon: '🖼️' },
];

export const WorkspaceSwitcher: React.FC = () => {
  const { currentWorkspace, setWorkspace } = useWorkspaceStore();

  return (
    <div className="workspace-switcher">
      <div className="segmented-control">
        {WORKSPACE_TABS.map((tab) => (
          <button
            key={tab.id}
            className={`segment-btn ${currentWorkspace === tab.id ? 'active' : ''}`}
            onClick={() => setWorkspace(tab.id)}
          >
            <span className="btn-icon">{tab.icon}</span>
            <span className="btn-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

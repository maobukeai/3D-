/**
 * 模型工作区 - 大卡片 3D 预览风格
 */
import React from 'react';
import { useWorkspaceStore } from '../stores/workspaceStore';
import { VirtualGrid } from './VirtualGrid';
import type { ModelDetails } from '../types/core';

interface ModelCardProps {
  model: ModelDetails;
  isSelected: boolean;
  onClick: () => void;
}

const ModelCard: React.FC<ModelCardProps> = ({ model, isSelected, onClick }) => (
  <div
    className={`model-card ${isSelected ? 'selected' : ''}`}
    onClick={onClick}
  >
    <div className="model-preview">
      {/* 3D 预览占位符 - 实际使用 Three.js */}
      <div className="preview-placeholder">
        <span className="placeholder-icon">📦</span>
        <span className="placeholder-text">{model.name}</span>
      </div>
      {model.stats && (
        <div className="model-stats-overlay">
          <span>{(model.stats.triangles / 1000).toFixed(1)}K 面</span>
        </div>
      )}
    </div>
    <div className="model-info">
      <h3 className="model-name">{model.name}</h3>
      <p className="model-meta">
        {model.format.toUpperCase()} • {(model.size / 1024 / 1024).toFixed(2)} MB
      </p>
    </div>
  </div>
);

export const ModelWorkspace: React.FC<{ models: ModelDetails[] }> = ({ models }) => {
  const { selectedIds, toggleSelection, clearSelection } = useWorkspaceStore();

  const handleModelClick = (id: string) => {
    toggleSelection(id);
  };

  return (
    <div className="workspace-container">
      <VirtualGrid
        items={models}
        itemHeight={320}
        columns={3}
        gap={20}
        renderItem={(item) => (
          <ModelCard
            key={item.id}
            model={item as ModelDetails}
            isSelected={selectedIds.has(item.id)}
            onClick={() => handleModelClick(item.id)}
          />
        )}
      />
    </div>
  );
};

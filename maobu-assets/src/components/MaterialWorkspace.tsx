/**
 * 材质工作区 - PBR 四通道网格预览
 */
import React from 'react';
import { useWorkspaceStore } from '../stores/workspaceStore';
import { VirtualGrid } from './VirtualGrid';
import type { MaterialDetails } from '../types/core';

interface MaterialCardProps {
  material: MaterialDetails;
  isSelected: boolean;
  onClick: () => void;
}

const MaterialCard: React.FC<MaterialCardProps> = ({ material, isSelected, onClick }) => (
  <div
    className={`material-card ${isSelected ? 'selected' : ''}`}
    onClick={onClick}
  >
    <div className="pbr-grid">
      {material.channels.albedo && (
        <div className="pbr-channel">
          <span className="channel-label">Albedo</span>
          <div className="channel-preview albedo" />
        </div>
      )}
      {material.channels.normal && (
        <div className="pbr-channel">
          <span className="channel-label">Normal</span>
          <div className="channel-preview normal" />
        </div>
      )}
      {material.channels.roughness && (
        <div className="pbr-channel">
          <span className="channel-label">Roughness</span>
          <div className="channel-preview roughness" />
        </div>
      )}
      {material.channels.metalness && (
        <div className="pbr-channel">
          <span className="channel-label">Metalness</span>
          <div className="channel-preview metalness" />
        </div>
      )}
    </div>
    <div className="material-info">
      <h3 className="material-name">{material.name}</h3>
      {material.resolution && (
        <p className="material-meta">
          {material.resolution.width}×{material.resolution.height}
        </p>
      )}
    </div>
  </div>
);

export const MaterialWorkspace: React.FC<{ materials: MaterialDetails[] }> = ({ materials }) => {
  const { selectedIds, toggleSelection } = useWorkspaceStore();

  return (
    <div className="workspace-container">
      <VirtualGrid
        items={materials}
        itemHeight={280}
        columns={4}
        gap={16}
        renderItem={(item) => (
          <MaterialCard
            key={item.id}
            material={item as MaterialDetails}
            isSelected={selectedIds.has(item.id)}
            onClick={() => toggleSelection(item.id)}
          />
        )}
      />
    </div>
  );
};

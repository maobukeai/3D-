import React from 'react';
import type { MaterialAsset } from '../../types/asset';

interface MaterialCardProps {
  material: MaterialAsset;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({ material, isSelected, onSelect }) => {
  return (
    <div
      className={`card-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(material.id)}
      style={{ padding: 8 }}
    >
      {/* PBR 通道4宫格微显示 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 4,
          aspectRatio: '1',
          borderRadius: 6,
          overflow: 'hidden',
          backgroundColor: '#14161b',
        }}
      >
        <div style={{ backgroundColor: '#8b5cf6' }} title="Albedo" />
        <div style={{ backgroundColor: '#3b82f6' }} title="Normal" />
        <div style={{ backgroundColor: '#6b7280' }} title="Roughness" />
        <div style={{ backgroundColor: '#f59e0b' }} title="Metallic" />
      </div>

      <div style={{ marginTop: 6, textAlign: 'center' }}>
        <div className="card-title" title={material.name}>{material.name}</div>
      </div>
    </div>
  );
};

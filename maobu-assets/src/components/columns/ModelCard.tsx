import React from 'react';
import type { ModelAsset } from '../../types/asset';

interface ModelCardProps {
  model: ModelAsset;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, isSelected, onSelect }) => {
  return (
    <div
      className={`card-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(model.id)}
    >
      <div className="card-thumb-wrapper">
        <img className="card-thumb-img" src={model.thumbnailUrl} alt={model.name} loading="lazy" />
        {model.isStarred && <span className="card-star-badge">★</span>}
      </div>
      <div className="card-meta-info">
        <div className="card-title" title={model.name}>{model.name}</div>
        <div className="card-subtext">{model.sizeFormatted}</div>
      </div>
    </div>
  );
};

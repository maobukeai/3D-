import React from 'react';
import type { ImageAsset } from '../../types/asset';

interface ImageCardProps {
  image: ImageAsset;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image, isSelected, onSelect }) => {
  return (
    <div
      className={`card-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(image.id)}
    >
      <div className="card-thumb-wrapper">
        <img className="card-thumb-img" src={image.previewUrl} alt={image.name} loading="lazy" />
        {image.isHDR && (
          <span
            style={{
              position: 'absolute',
              top: 4,
              left: 4,
              fontSize: 9,
              fontWeight: 700,
              backgroundColor: '#2563eb',
              color: '#fff',
              padding: '1px 4px',
              borderRadius: 3,
            }}
          >
            HDR
          </span>
        )}
      </div>
      <div className="card-meta-info">
        <div className="card-title" title={image.name}>{image.name}</div>
      </div>
    </div>
  );
};

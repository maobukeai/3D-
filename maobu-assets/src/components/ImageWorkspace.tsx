/**
 * 图片工作区 - 瀑布流布局 (Masonry)
 * 针对大量图片优化，支持懒加载
 */
import React, { useState, useEffect } from 'react';
import { useWorkspaceStore } from '../stores/workspaceStore';
import type { ImageDetails } from '../types/core';

interface ImageCardProps {
  image: ImageDetails;
  isSelected: boolean;
  onClick: () => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, isSelected, onClick }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`image-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      style={{ aspectRatio: image.resolution ? `${image.resolution.width}/${image.resolution.height}` : '4/3' }}
    >
      {!loaded && <div className="image-skeleton" />}
      <img
        src={image.thumbnail}
        alt={image.name}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
      <div className="image-overlay">
        <span className="image-name">{image.name}</span>
        {image.resolution && (
          <span className="image-resolution">
            {image.resolution.width}×{image.resolution.height}
          </span>
        )}
      </div>
    </div>
  );
};

export const ImageWorkspace: React.FC<{ images: ImageDetails[] }> = ({ images }) => {
  const { selectedIds, toggleSelection } = useWorkspaceStore();
  
  // 简单的多列瀑布流实现
  const columns = 5;
  const columnData: ImageDetails[][] = Array.from({ length: columns }, () => []);
  
  images.forEach((image, index) => {
    columnData[index % columns].push(image);
  });

  return (
    <div className="masonry-container">
      {columnData.map((column, colIndex) => (
        <div key={colIndex} className="masonry-column">
          {column.map((image) => (
            <ImageCard
              key={image.id}
              image={image}
              isSelected={selectedIds.has(image.id)}
              onClick={() => toggleSelection(image.id)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

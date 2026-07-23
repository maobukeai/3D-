import React from 'react';
import { ImageHDRIPreview } from '../viewports/ImageHDRIPreview';
import { ImageCard } from './ImageCard';
import { ImageIcon, FilterIcon, GridIcon } from '../icons/SvgIcons';
import { useAssetStore } from '../../stores/useAssetStore';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const ImageColumn: React.FC = () => {
  const images = useAssetStore((state) => state.images);
  const { selectedAssetId, setSelectedAsset } = useWorkspaceStore();

  return (
    <div className="workspace-column">
      <div className="column-header">
        <div className="column-title">
          <ImageIcon size={14} color="#8b5cf6" />
          <span>图片素材</span>
        </div>
        <div className="column-tools">
          <button className="header-tool-btn" title="筛选"><FilterIcon size={13} /></button>
          <button className="header-tool-btn" title="视图"><GridIcon size={13} /></button>
        </div>
      </div>

      <div className="column-viewport-container">
        <ImageHDRIPreview />
      </div>

      <div className="column-grid-section">
        <div className="breadcrumb-bar">
          <div>
            <span style={{ color: '#8b5cf6' }}>图片素材</span> &gt; <span>HDRI</span>
          </div>
          <span>1,246 个项目</span>
        </div>

        <div className="cards-scroll-area">
          {images.map((img) => (
            <ImageCard
              key={img.id}
              image={img}
              isSelected={selectedAssetId === img.id}
              onSelect={(id) => setSelectedAsset(id, 'image')}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

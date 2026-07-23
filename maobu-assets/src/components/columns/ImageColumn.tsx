import React from 'react';
import { ImageHDRIPreview } from '../viewports/ImageHDRIPreview';
import { ImageCard } from './ImageCard';
import { useAssetStore } from '../../stores/useAssetStore';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const ImageColumn: React.FC = () => {
  const images = useAssetStore((state) => state.images);
  const { selectedAssetId, setSelectedAsset } = useWorkspaceStore();

  return (
    <div className="workspace-column">
      {/* 顶部标题栏 */}
      <div className="column-header">
        <div className="column-title">
          <span>🖼</span>
          <span>图片素材</span>
        </div>
        <div className="column-tools">
          <button className="header-tool-btn" title="筛选">🌪</button>
          <button className="header-tool-btn" title="视图">⊞</button>
          <button className="header-tool-btn" title="更多">⋮</button>
        </div>
      </div>

      {/* 上半部: 高清 HDRI 大图视口 */}
      <div className="column-viewport-container">
        <ImageHDRIPreview />
      </div>

      {/* 下半部: 面包屑与 HDRI/图片卡片网格 */}
      <div className="column-grid-section">
        <div className="breadcrumb-bar">
          <div>
            <span style={{ color: '#3b82f6' }}>图片素材</span> &gt; <span>HDRI</span>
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

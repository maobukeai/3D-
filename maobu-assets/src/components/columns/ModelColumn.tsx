import React from 'react';
import { Model3DViewport } from '../viewports/Model3DViewport';
import { ModelCard } from './ModelCard';
import { BoxIcon, FilterIcon, GridIcon } from '../icons/SvgIcons';
import { useAssetStore } from '../../stores/useAssetStore';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const ModelColumn: React.FC = () => {
  const models = useAssetStore((state) => state.models);
  const { selectedAssetId, setSelectedAsset } = useWorkspaceStore();

  return (
    <div className="workspace-column">
      <div className="column-header">
        <div className="column-title">
          <BoxIcon size={14} color="#3b82f6" />
          <span>3D 模型</span>
        </div>
        <div className="column-tools">
          <button className="header-tool-btn" title="筛选"><FilterIcon size={13} /></button>
          <button className="header-tool-btn" title="视图"><GridIcon size={13} /></button>
        </div>
      </div>

      <div className="column-viewport-container">
        <Model3DViewport />
      </div>

      <div className="column-grid-section">
        <div className="breadcrumb-bar">
          <div>
            <span style={{ color: '#3b82f6' }}>3D 模型</span> &gt; <span>家具</span>
          </div>
          <span>1,053 个项目</span>
        </div>

        <div className="cards-scroll-area">
          {models.map((model) => (
            <ModelCard
              key={model.id}
              model={model}
              isSelected={selectedAssetId === model.id}
              onSelect={(id) => setSelectedAsset(id, 'model')}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

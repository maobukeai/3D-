import React from 'react';
import { MaterialShaderBall } from '../viewports/MaterialShaderBall';
import { MaterialCard } from './MaterialCard';
import { PaletteIcon, FilterIcon, GridIcon } from '../icons/SvgIcons';
import { useAssetStore } from '../../stores/useAssetStore';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const MaterialColumn: React.FC = () => {
  const materials = useAssetStore((state) => state.materials);
  const { selectedAssetId, setSelectedAsset } = useWorkspaceStore();

  return (
    <div className="workspace-column">
      <div className="column-header">
        <div className="column-title">
          <PaletteIcon size={14} color="#10b981" />
          <span>贴图材质</span>
        </div>
        <div className="column-tools">
          <button className="header-tool-btn" title="筛选"><FilterIcon size={13} /></button>
          <button className="header-tool-btn" title="视图"><GridIcon size={13} /></button>
        </div>
      </div>

      <div className="column-viewport-container">
        <MaterialShaderBall />
      </div>

      <div className="column-grid-section">
        <div className="breadcrumb-bar">
          <div>
            <span style={{ color: '#10b981' }}>贴图材质</span> &gt; <span>PBR 材质</span>
          </div>
          <span>3,254 个项目</span>
        </div>

        <div className="cards-scroll-area">
          {materials.map((mat) => (
            <MaterialCard
              key={mat.id}
              material={mat}
              isSelected={selectedAssetId === mat.id}
              onSelect={(id) => setSelectedAsset(id, 'material')}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { MaterialShaderBall } from '../viewports/MaterialShaderBall';
import { MaterialCard } from './MaterialCard';
import { useAssetStore } from '../../stores/useAssetStore';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const MaterialColumn: React.FC = () => {
  const materials = useAssetStore((state) => state.materials);
  const { selectedAssetId, setSelectedAsset } = useWorkspaceStore();

  return (
    <div className="workspace-column">
      {/* 顶部标题栏 */}
      <div className="column-header">
        <div className="column-title">
          <span>🎨</span>
          <span>贴图材质</span>
        </div>
        <div className="column-tools">
          <button className="header-tool-btn" title="筛选">🌪</button>
          <button className="header-tool-btn" title="视图">⊞</button>
          <button className="header-tool-btn" title="更多">⋮</button>
        </div>
      </div>

      {/* 上半部: PBR 材质球 3D 视口 */}
      <div className="column-viewport-container">
        <MaterialShaderBall />
      </div>

      {/* 下半部: 面包屑与 材质卡片网格 */}
      <div className="column-grid-section">
        <div className="breadcrumb-bar">
          <div>
            <span style={{ color: '#3b82f6' }}>贴图材质</span> &gt; <span>PBR 材质</span>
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

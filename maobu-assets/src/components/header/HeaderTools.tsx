import React from 'react';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const HeaderTools: React.FC = () => {
  const { cardZoomScale, setCardZoomScale } = useWorkspaceStore();

  return (
    <div className="header-tools">
      <button className="header-tool-btn" title="筛选器">
        🌪
      </button>
      <button className="header-tool-btn" title="网格布局">
        ⊞
      </button>
      <button className="header-tool-btn" title="全屏视口">
        ⛶
      </button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 6 }}>
        <span style={{ fontSize: 10, color: 'var(--text-sub)' }}>—</span>
        <input
          type="range"
          min="0.6"
          max="1.4"
          step="0.1"
          value={cardZoomScale}
          onChange={(e) => setCardZoomScale(parseFloat(e.target.value))}
          style={{ width: 60, accentColor: 'var(--accent-blue)', cursor: 'pointer' }}
        />
        <span style={{ fontSize: 10, color: 'var(--text-sub)' }}>＋</span>
      </div>
    </div>
  );
};

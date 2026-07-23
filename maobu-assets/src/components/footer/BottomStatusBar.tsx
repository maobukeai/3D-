import React from 'react';
import { useWorkspaceStore } from '../../stores/useWorkspaceStore';

export const BottomStatusBar: React.FC = () => {
  const { cardZoomScale, setCardZoomScale } = useWorkspaceStore();

  return (
    <footer className="app-statusbar">
      {/* 左侧控制按钮链 */}
      <div className="statusbar-left">
        <button className="statusbar-icon-btn" title="截屏预览">📷</button>
        <button className="statusbar-icon-btn" title="录制动画">🎥</button>
        <button className="statusbar-icon-btn" title="打包导出">📦</button>
        <button className="statusbar-icon-btn" title="状态配置">⚙</button>
      </div>

      {/* 中间选中提示 */}
      <div className="statusbar-center">
        <span>已选择 1 个项目 (12.4 MB)</span>
      </div>

      {/* 右侧卡片尺寸滑块控制 */}
      <div className="statusbar-right">
        <div className="zoom-slider-group">
          <span>—</span>
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.1"
            className="zoom-slider"
            value={cardZoomScale}
            onChange={(e) => setCardZoomScale(parseFloat(e.target.value))}
          />
          <span>＋</span>
        </div>

        <button className="statusbar-icon-btn" title="大网格">⊞</button>
        <button className="statusbar-icon-btn" title="列表模式">≡</button>
      </div>
    </footer>
  );
};

import React from 'react';
import { GlobalSearch } from './GlobalSearch';
import { HeaderTools } from './HeaderTools';
import { useThemeStore } from '../../stores/useThemeStore';

export const TopHeader: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="app-title-group">
          <div className="app-logo-icon">📦</div>
          <span className="app-title">3D 素材管理器</span>
          <span className="app-version">v1.0.0</span>
        </div>
      </div>

      <div className="header-center">
        <GlobalSearch />
        <HeaderTools />
      </div>

      <div className="header-right">
        <button
          className="header-tool-btn"
          title={theme === 'dark' ? '切换至浅色主题' : '切换至深色主题'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className="header-tool-btn" title="软件设置">
          ⚙
        </button>
        <button className="header-tool-btn" title="帮助中心">
          ❓
        </button>

        <div className="window-controls">
          <button className="window-btn" title="最小化">—</button>
          <button className="window-btn" title="最大化">口</button>
          <button className="window-btn close" title="关闭窗口">✕</button>
        </div>
      </div>
    </header>
  );
};

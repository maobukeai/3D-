import React from 'react';
import { TopHeader } from './components/header/TopHeader';
import { LeftSidebar } from './components/sidebar/LeftSidebar';
import { ModelColumn } from './components/columns/ModelColumn';
import { MaterialColumn } from './components/columns/MaterialColumn';
import { ImageColumn } from './components/columns/ImageColumn';
import { RightInspector } from './components/inspector/RightInspector';
import { BottomStatusBar } from './components/footer/BottomStatusBar';

// 引入全局层叠样式
import './styles/index.css';
import './styles/header.css';
import './styles/sidebar.css';
import './styles/columns.css';
import './styles/inspector.css';
import './styles/statusbar.css';

export const App: React.FC = () => {
  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* 顶部工具栏 */}
      <TopHeader />

      {/* 主工作空间 (左边栏 + 中间三列 + 右侧属性检查栏) */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* 左侧侧边栏 */}
        <LeftSidebar />

        {/* 中间核心：三栏并排工作区 (3D模型列 + 贴图材质列 + 图片素材列) */}
        <main className="workspace-three-columns">
          <ModelColumn />
          <MaterialColumn />
          <ImageColumn />
        </main>

        {/* 右侧属性检查器 */}
        <RightInspector />
      </div>

      {/* 底部状态栏 */}
      <BottomStatusBar />
    </div>
  );
};

export default App;

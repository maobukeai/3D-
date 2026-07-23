import React, { useState } from 'react';
import { BasicInfoPanel } from './BasicInfoPanel';
import { TagManagerPanel } from './TagManagerPanel';
import { ThumbnailsPanel } from './ThumbnailsPanel';
import { LinkedAssetsPanel } from './LinkedAssetsPanel';
import { CustomPropsPanel } from './CustomPropsPanel';

export const RightInspector: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'preview' | 'history'>('info');

  return (
    <aside className="right-inspector">
      {/* 顶部 Tab 切换 */}
      <div className="inspector-tabs">
        <button
          className={`inspector-tab-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          信息
        </button>
        <button
          className={`inspector-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          预览
        </button>
        <button
          className={`inspector-tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          历史
        </button>
      </div>

      {/* Tab 内容区 */}
      <div className="inspector-content">
        {activeTab === 'info' && (
          <>
            <BasicInfoPanel />
            <TagManagerPanel />
            <ThumbnailsPanel />
            <LinkedAssetsPanel />
            <CustomPropsPanel />
          </>
        )}

        {activeTab === 'preview' && (
          <div style={{ textAlign: 'center', color: 'var(--text-sub)', paddingTop: 20 }}>
            <span>全屏高清 3D 渲染图列表...</span>
          </div>
        )}

        {activeTab === 'history' && (
          <div style={{ fontSize: 11, color: 'var(--text-sub)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div>• 2024-05-20 14:30: 更新关联材质 Leather_Brown_01</div>
            <div>• 2024-04-10 09:15: 导出至 Blender 4.1</div>
            <div>• 2024-03-18 10:22: 第一次导入模型仓库</div>
          </div>
        )}
      </div>
    </aside>
  );
};

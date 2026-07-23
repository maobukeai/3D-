import React from 'react';

export const ImageHDRIPreview: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <img
        src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&q=80"
        alt="studio_loft_8k.hdr"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* 8K / HDR 标签角标 */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          display: 'flex',
          gap: 6,
        }}
      >
        <span style={{ fontSize: 10, fontWeight: 700, backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff', padding: '2px 6px', borderRadius: 3 }}>8K</span>
        <span style={{ fontSize: 10, fontWeight: 700, backgroundColor: 'rgba(37,99,235,0.8)', color: '#fff', padding: '2px 6px', borderRadius: 3 }}>HDR</span>
      </div>

      {/* 图片标题 */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          fontSize: 11,
          color: '#fff',
          textShadow: '0 1px 3px rgba(0,0,0,0.8)',
          fontWeight: 600,
        }}
      >
        studio_loft_8k.hdr
      </div>

      {/* 收藏 & 下载悬浮按钮组 */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          right: 10,
          display: 'flex',
          gap: 6,
        }}
      >
        <button className="header-tool-btn" style={{ width: 26, height: 26, backgroundColor: 'rgba(0,0,0,0.5)', color: '#f59e0b' }} title="收藏">⭐</button>
        <button className="header-tool-btn" style={{ width: 26, height: 26, backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff' }} title="下载/导出">⤓</button>
      </div>
    </div>
  );
};

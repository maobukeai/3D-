import React from 'react';

export const LinkedAssetsPanel: React.FC = () => {
  const linkedItems = [
    { label: '贴图材质', value: 'Leather_Brown_01' },
    { label: '贴图材质', value: 'Wood_Oak_01' },
    { label: '贴图', value: 'Chair_Normal.png' },
    { label: '图片', value: 'chair_reference.jpg' },
  ];

  return (
    <div className="inspector-block">
      <div className="inspector-block-title">关联资源</div>
      <div className="linked-list">
        {linkedItems.map((item, idx) => (
          <div key={idx} className="linked-item">
            <span style={{ color: 'var(--text-sub)' }}>{item.label}</span>
            <span style={{ color: '#3b82f6', textDecoration: 'underline', cursor: 'pointer' }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

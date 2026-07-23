import React from 'react';

export const TagCloud: React.FC = () => {
  const tags = [
    { name: '现代', count: '1,245' },
    { name: '工业风', count: '896' },
    { name: '室内', count: '2,153' },
    { name: '室外', count: '2,654' },
    { name: '木质', count: '1,856' },
    { name: '金属', count: '1,365' },
    { name: '科幻', count: '542' },
    { name: '自然', count: '3,256' },
  ];

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">
        <span>标签</span>
        <span>^</span>
      </div>
      <div className="tag-cloud">
        {tags.map((t) => (
          <div key={t.name} className="tag-chip">
            <span>{t.name}</span>
            <span className="tag-count">{t.count}</span>
          </div>
        ))}
        <div className="tag-chip" style={{ borderStyle: 'dashed' }} title="添加新标签">
          <span>＋</span>
        </div>
      </div>
    </div>
  );
};

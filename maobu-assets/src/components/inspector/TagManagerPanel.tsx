import React from 'react';

export const TagManagerPanel: React.FC = () => {
  const tags = ['家具', '现代', '皮革', '木质'];

  return (
    <div className="inspector-block">
      <div className="inspector-block-title">标签</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: 11,
              backgroundColor: 'var(--bg-dark-card)',
              border: '1px solid var(--border-color)',
              padding: '2px 8px',
              borderRadius: 4,
              color: 'var(--text-main)',
            }}
          >
            {tag}
          </span>
        ))}
        <span
          style={{
            fontSize: 11,
            border: '1px dashed var(--text-sub)',
            padding: '2px 8px',
            borderRadius: 4,
            color: 'var(--text-sub)',
            cursor: 'pointer',
          }}
        >
          ＋
        </span>
      </div>
    </div>
  );
};

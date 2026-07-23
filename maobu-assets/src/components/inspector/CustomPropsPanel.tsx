import React from 'react';

export const CustomPropsPanel: React.FC = () => {
  const customProps = [
    { label: '作者', value: '3D Asset Manager' },
    { label: '版权', value: '© 2024' },
    { label: '来源', value: 'Poly Haven' },
  ];

  return (
    <div className="inspector-block">
      <div className="inspector-block-title">自定义属性</div>
      <div className="info-grid">
        {customProps.map((item) => (
          <div key={item.label} className="info-row">
            <span className="info-label">{item.label}</span>
            <span className="info-value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

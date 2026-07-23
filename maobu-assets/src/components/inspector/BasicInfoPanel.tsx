import React from 'react';

export const BasicInfoPanel: React.FC = () => {
  const infoData = [
    { label: '名称', value: 'Vintage_Chair.glb' },
    { label: '类型', value: '3D 模型' },
    { label: '格式', value: 'gltf 2.0' },
    { label: '大小', value: '12.4 MB' },
    { label: '面数', value: '45,231' },
    { label: '顶点', value: '52,865' },
    { label: '材质数', value: '3' },
    { label: '骨骼数', value: '-' },
    { label: '修改时间', value: '2024-05-20 14:30' },
    { label: '创建时间', value: '2024-03-18 10:22' },
  ];

  return (
    <div className="inspector-block">
      <div className="inspector-block-title">基本信息</div>
      <div className="info-grid">
        {infoData.map((item) => (
          <div key={item.label} className="info-row">
            <span className="info-label">{item.label}</span>
            <span className="info-value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

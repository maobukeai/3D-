import React from 'react';

export const ImportButton: React.FC = () => {
  return (
    <button className="import-btn" onClick={() => alert('触发本地 3D/贴图素材导入流程')}>
      <span>＋</span>
      <span>导入素材</span>
    </button>
  );
};

import React from 'react';
import { PlusIcon } from '../icons/SvgIcons';

export const ImportButton: React.FC = () => {
  return (
    <button className="import-btn" onClick={() => alert('触发本地 3D/贴图素材导入流程')}>
      <PlusIcon size={14} color="#ffffff" />
      <span>导入素材</span>
    </button>
  );
};

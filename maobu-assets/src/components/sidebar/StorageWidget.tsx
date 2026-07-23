import React from 'react';

export const StorageWidget: React.FC = () => {
  return (
    <div className="storage-widget">
      <div className="storage-info">
        <span>存储空间</span>
        <span>512 GB / 2 TB</span>
      </div>
      <div className="storage-progress-bar">
        <div className="storage-progress-fill" />
      </div>
    </div>
  );
};

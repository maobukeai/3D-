import React from 'react';

export const ThumbnailsPanel: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&q=80',
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=150&q=80',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=150&q=80',
  ];

  return (
    <div className="inspector-block">
      <div className="inspector-block-title">预览图</div>
      <div className="preview-grid">
        {images.map((url, idx) => (
          <div key={idx} className="preview-thumb">
            <img src={url} alt={`Preview ${idx + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

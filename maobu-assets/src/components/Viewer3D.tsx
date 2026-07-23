import { useAppStore } from '../../stores/appStore';
import { useViewer3D } from './hooks/useViewer3D';

export function Viewer3D() {
  const selectedAssetId = useAppStore((state) => state.selectedAssetId);
  const assets = useAppStore((state) => state.assets);
  const selectedAsset = assets.find((a) => a.id === selectedAssetId) || null;
  
  const { containerRef, isLoading, error, resetView } = useViewer3D({
    asset: selectedAsset,
  });

  return (
    <div className="viewer-3d-container" style={{ 
      width: '100%', 
      height: '100%', 
      position: 'relative',
      background: '#1a1a1a'
    }}>
      <div 
        ref={containerRef} 
        style={{ 
          width: '100%', 
          height: '100%',
          outline: 'none'
        }} 
      />
      
      {/* Toolbar */}
      <div style={{
        position: 'absolute',
        top: 10,
        right: 10,
        display: 'flex',
        gap: '8px',
        zIndex: 10
      }}>
        <button
          onClick={resetView}
          style={{
            padding: '8px 12px',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            backdropFilter: 'blur(4px)'
          }}
        >
          重置视图
        </button>
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontSize: '14px'
        }}>
          加载中...
        </div>
      )}

      {/* Error message */}
      {error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#ff6b6b',
          fontSize: '14px',
          background: 'rgba(0,0,0,0.8)',
          padding: '12px 24px',
          borderRadius: '4px'
        }}>
          {error}
        </div>
      )}

      {/* Asset info overlay */}
      {selectedAsset && !isLoading && (
        <div style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          color: 'white',
          fontSize: '12px',
          background: 'rgba(0,0,0,0.6)',
          padding: '8px 12px',
          borderRadius: '4px',
          backdropFilter: 'blur(4px)'
        }}>
          <div>{selectedAsset.name}</div>
          <div style={{ opacity: 0.7 }}>
            {selectedAsset.fileType === 'model_3d' && 
              `${selectedAsset.metadata.faceCount || 0} 面 • ${selectedAsset.metadata.vertexCount || 0} 顶点`}
          </div>
        </div>
      )}
    </div>
  );
}

import { useAppStore } from '../../stores/appStore';

export function AssetGrid() {
  const assets = useAppStore((state) => state.assets);
  const selectedAssetId = useAppStore((state) => state.selectedAssetId);
  const selectAsset = useAppStore((state) => state.selectAsset);
  const searchQuery = useAppStore((state) => state.searchQuery);
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);

  const filteredAssets = assets.filter((asset) =>
    asset.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%',
      background: '#2a2a2a'
    }}>
      {/* Search bar */}
      <div style={{ padding: '12px', borderBottom: '1px solid #3a3a3a' }}>
        <input
          type="text"
          placeholder="搜索素材..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: '#1a1a1a',
            border: '1px solid #3a3a3a',
            borderRadius: '4px',
            color: 'white',
            fontSize: '14px',
            outline: 'none'
          }}
        />
      </div>

      {/* Grid */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: '12px',
        alignItems: 'start'
      }}>
        {filteredAssets.length === 0 ? (
          <div style={{
            gridColumn: '1 / -1',
            textAlign: 'center',
            color: '#666',
            padding: '40px 20px'
          }}>
            {searchQuery ? '未找到匹配的素材' : '暂无素材'}
            <div style={{ fontSize: '12px', marginTop: '8px' }}>
              {searchQuery ? '尝试其他关键词' : '拖拽文件到此处添加素材'}
            </div>
          </div>
        ) : (
          filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => selectAsset(asset.id)}
              style={{
                background: selectedAssetId === asset.id ? '#3a5c8a' : '#333',
                borderRadius: '6px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: selectedAssetId === asset.id ? '2px solid #4a9eff' : '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (selectedAssetId !== asset.id) {
                  e.currentTarget.style.background = '#404040';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedAssetId !== asset.id) {
                  e.currentTarget.style.background = '#333';
                }
              }}
            >
              {/* Thumbnail */}
              <div style={{
                aspectRatio: '1',
                background: '#1a1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px'
              }}>
                {getFileIcon(asset.fileType)}
              </div>

              {/* Info */}
              <div style={{
                padding: '8px',
                fontSize: '12px',
                color: 'white'
              }}>
                <div style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  marginBottom: '4px'
                }}>
                  {asset.name}
                </div>
                <div style={{
                  opacity: 0.6,
                  fontSize: '10px'
                }}>
                  {formatFileSize(asset.metadata.fileSize)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Status bar */}
      <div style={{
        padding: '8px 12px',
        borderTop: '1px solid #3a3a3a',
        fontSize: '12px',
        color: '#888',
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        <span>{filteredAssets.length} / {assets.length} 个素材</span>
        {selectedAssetId && (
          <span>已选择：{assets.find(a => a.id === selectedAssetId)?.name}</span>
        )}
      </div>
    </div>
  );
}

function getFileIcon(type: string): string {
  switch (type) {
    case 'model_3d': return '📦';
    case 'texture': return '🖼️';
    case 'material': return '🎨';
    case 'hdr': return '🌅';
    default: return '📄';
  }
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

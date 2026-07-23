/**
 * 高性能虚拟滚动网格组件
 * 核心优化：只渲染可视区域 + 预加载，支持 10 万 + 数据不卡顿
 */
import React, { useRef, useMemo } from 'react';
import type { Asset } from '../types/core';

interface VirtualGridProps {
  items: Asset[];
  renderItem: (item: Asset, index: number) => React.ReactNode;
  itemHeight?: number;
  columns?: number;
  gap?: number;
  overhead?: number;
}

export const VirtualGrid: React.FC<VirtualGridProps> = ({
  items,
  renderItem,
  itemHeight = 280,
  columns = 4,
  gap = 16,
  overhead = 10,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = React.useState(0);
  const [containerHeight, setContainerHeight] = React.useState(800);

  // 处理滚动事件 (使用 requestAnimationFrame 优化)
  const handleScroll = React.useCallback(() => {
    if (!containerRef.current) return;
    
    let rafId: number;
    const onScroll = () => {
      setScrollTop(containerRef.current!.scrollTop);
      rafId = requestAnimationFrame(onScroll);
    };
    rafId = requestAnimationFrame(onScroll);
    
    return () => cancelAnimationFrame(rafId);
  }, []);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setContainerHeight(container.clientHeight);
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerHeight(entry.contentRect.height);
      }
    });
    resizeObserver.observe(container);

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // 计算可视区域
  const { visibleStart, visibleEnd, totalHeight, offsetY } = useMemo(() => {
    const totalRows = Math.ceil(items.length / columns);
    const totalHeight = totalRows * (itemHeight + gap) - gap;
    
    const currentRow = Math.floor(scrollTop / (itemHeight + gap));
    const visibleStart = Math.max(0, (currentRow - overhead) * columns);
    const visibleEnd = Math.min(
      items.length,
      (currentRow + Math.ceil(containerHeight / (itemHeight + gap)) + overhead) * columns
    );

    return { visibleStart, visibleEnd, totalHeight, offsetY: currentRow * (itemHeight + gap) - gap };
  }, [items.length, columns, itemHeight, gap, scrollTop, containerHeight, overhead]);

  const visibleItems = items.slice(visibleStart, visibleEnd);

  return (
    <div
      ref={containerRef}
      className="virtual-grid-container"
      style={{
        flex: 1,
        overflowY: 'auto',
        contain: 'strict',
        willChange: 'scroll-position',
      }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: offsetY,
            left: 0,
            right: 0,
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: `${gap}px`,
            padding: `${gap}px`,
          }}
        >
          {visibleItems.map((item, index) => (
            <React.Fragment key={item.id}>
              {renderItem(item, visibleStart + index)}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

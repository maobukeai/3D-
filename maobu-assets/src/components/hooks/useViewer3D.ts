import { useState, useEffect, useRef } from 'react';
import { viewer3DService } from '../../services/viewer3D';
import type { Asset } from '../../types';

interface UseViewer3DProps {
  asset: Asset | null;
}

export function useViewer3D({ asset }: UseViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (containerRef.current && !isInitialized) {
      viewer3DService
        .initialize(containerRef.current)
        .then(() => setIsInitialized(true))
        .catch((err) => {
          console.error('Failed to initialize 3D viewer:', err);
          setError('Failed to initialize 3D viewer');
        });
    }

    return () => {
      viewer3DService.destroy();
    };
  }, []);

  useEffect(() => {
    if (isInitialized && asset) {
      setIsLoading(true);
      setError(null);
      
      viewer3DService
        .loadAsset(asset)
        .then(() => setIsLoading(false))
        .catch((err) => {
          console.error('Failed to load asset:', err);
          setError('Failed to load asset');
          setIsLoading(false);
        });
    }
  }, [asset, isInitialized]);

  return {
    containerRef,
    isInitialized,
    isLoading,
    error,
    resetView: () => viewer3DService.resetView(),
  };
}

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Cell } from './Cell';
import { calculateZoomOrigin, getEraseAreaIndices } from '../utils/drawing';

export function Grid({
  activeTool,
  cells,
  eraseSize,
  onBrushContinue,
  onBrushStart,
  onErase,
  onFill,
  onZoom,
  size,
  transformOrigin,
  zoomLevel,
}) {
  const gridRef = useRef(null);
  const pointerDownRef = useRef(false);
  const [previewIndices, setPreviewIndices] = useState([]);

  const previewSet = useMemo(() => new Set(previewIndices), [previewIndices]);

  useEffect(() => {
    setPreviewIndices([]);
  }, [size]);

  useEffect(() => {
    if (activeTool !== 'erase') {
      setPreviewIndices([]);
    }
  }, [activeTool]);

  useEffect(() => {
    const stopPointer = () => {
      pointerDownRef.current = false;
      setPreviewIndices([]);
    };

    window.addEventListener('pointerup', stopPointer);
    window.addEventListener('pointercancel', stopPointer);

    return () => {
      window.removeEventListener('pointerup', stopPointer);
      window.removeEventListener('pointercancel', stopPointer);
    };
  }, []);

  const handlePointerDown = useCallback((index, cellElement, event) => {
    if (activeTool === 'brush') {
      pointerDownRef.current = true;
      onBrushStart(index);
      event.preventDefault();
      return;
    }

    if (activeTool === 'fill') {
      onFill(index);
      return;
    }

    if (activeTool === 'zoom-in' || activeTool === 'zoom-out') {
      const origin = calculateZoomOrigin(gridRef.current, cellElement);
      onZoom(index, origin, activeTool === 'zoom-in' ? 'in' : 'out');
      return;
    }

    if (activeTool === 'erase') {
      onErase(index);
      setPreviewIndices([]);
    }
  }, [activeTool, onBrushStart, onErase, onFill, onZoom]);

  const handlePointerEnter = useCallback((index) => {
    if (activeTool === 'brush' && pointerDownRef.current) {
      onBrushContinue(index);
      return;
    }

    if (activeTool === 'erase') {
      setPreviewIndices(getEraseAreaIndices(size, eraseSize, index));
    }
  }, [activeTool, eraseSize, onBrushContinue, size]);

  return (
    <div
      className={`tool-${activeTool}`}
      id="grid"
      ref={gridRef}
      style={{
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        transform: `scale(${zoomLevel})`,
        transformOrigin,
      }}
      onPointerLeave={() => {
        if (activeTool === 'erase') {
          setPreviewIndices([]);
        }
      }}
    >
      {cells.map((color, index) => (
        <Cell
          color={color}
          index={index}
          isPreview={previewSet.has(index)}
          key={index}
          onPointerDown={handlePointerDown}
          onPointerEnter={handlePointerEnter}
        />
      ))}
    </div>
  );
}
export default Grid;
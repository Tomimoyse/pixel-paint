import React from 'react';

export const Cell = React.memo(function Cell({
  color,
  index,
  isPreview,
  onPointerDown,
  onPointerEnter,
}) {
  return (
    <div
      className={`cell${isPreview ? ' erase-preview' : ''}`}
      onPointerDown={(event) => onPointerDown(index, event.currentTarget, event)}
      onPointerEnter={() => onPointerEnter(index)}
      style={{ backgroundColor: color || 'white' }}
    />
  );
});
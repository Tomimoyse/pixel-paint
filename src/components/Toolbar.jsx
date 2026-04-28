import React, { useEffect, useRef, useState } from 'react';
import ColorControls from './ColorControls';

function ToolButton({ active, ariaLabel, children, onClick, title, ...buttonProps }) {
  return (
    <button
      aria-label={ariaLabel}
      className={`tool-btn${active ? ' active' : ''}`}
      onClick={onClick}
      title={title}
      type="button"
      {...buttonProps}
    >
      {children}
    </button>
  );
}

export function Toolbar({
  activeTool,
  canRedo,
  canUndo,
  isColorMenuOpen,
  currentColor,
  eraseSize,
  onColorChange,
  onColorMenuClose,
  onColorMenuToggle,
  onEraseSizeChange,
  onOpenSizeModal,
  onRedo,
  onReset,
  onToolChange,
  onUndo,
  recentColors,
}) {
  const eraseControlRef = useRef(null);
  const [isEraseMenuOpen, setEraseMenuOpen] = useState(false);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (!eraseControlRef.current?.contains(event.target)) {
        setEraseMenuOpen(false);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return (
    <div id="toolbar">
      <ToolButton ariaLabel="Reiniciar grilla" onClick={onReset} title="Reset">
        <i className="fa-solid fa-rotate-left" />
      </ToolButton>

      <ToolButton ariaLabel="Deshacer ultimo cambio" disabled={!canUndo} onClick={onUndo} title="Undo">
        <i className="fa-solid fa-arrow-left" />
      </ToolButton>

      <ToolButton ariaLabel="Rehacer ultimo cambio" disabled={!canRedo} onClick={onRedo} title="Redo">
        <i className="fa-solid fa-arrow-right" />
      </ToolButton>

      <button id="sizeBtn" onClick={onOpenSizeModal} type="button">Size</button>

      <ColorControls
        currentColor={currentColor}
        isMenuOpen={isColorMenuOpen}
        onColorChange={onColorChange}
        onMenuClose={onColorMenuClose}
        onMenuToggle={onColorMenuToggle}
        recentColors={recentColors}
      />

      <ToolButton active={activeTool === 'fill'} ariaLabel="Rellenar zona" onClick={() => onToolChange('fill')} title="Fill">
        <i className="fa-solid fa-fill" />
      </ToolButton>

      <ToolButton active={activeTool === 'zoom-in'} ariaLabel="Seleccionar zoom in" onClick={() => onToolChange('zoom-in')} title="Zoom in">
        <i className="fa-solid fa-magnifying-glass-plus" />
      </ToolButton>

      <ToolButton active={activeTool === 'zoom-out'} ariaLabel="Seleccionar zoom out" onClick={() => onToolChange('zoom-out')} title="Zoom out">
        <i className="fa-solid fa-magnifying-glass-minus" />
      </ToolButton>

      <ToolButton active={activeTool === 'brush'} ariaLabel="Modo pincel" onClick={() => onToolChange('brush')} title="Brush">
        <i className="fa-solid fa-paintbrush" />
      </ToolButton>

      <div id="eraseControl" ref={eraseControlRef}>
        <ToolButton active={activeTool === 'erase'} ariaLabel="Modo borrador" onClick={() => onToolChange('erase')} title="Erase">
          <i className="fa-solid fa-eraser" />
        </ToolButton>

        <button
          aria-expanded={isEraseMenuOpen}
          aria-label="Cambiar tamano del borrado"
          id="eraseSizeBtn"
          onClick={() => setEraseMenuOpen((open) => !open)}
          type="button"
        >
          ▾
        </button>

        {!isEraseMenuOpen ? null : (
          <div id="eraseSizeMenu" aria-label="Tamano del borrado">
            <label htmlFor="eraseSizeInput">Tamano del borrado</label>
            <input
              id="eraseSizeInput"
              max="20"
              min="1"
              onChange={(event) => onEraseSizeChange(Number(event.target.value))}
              type="number"
              value={eraseSize}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Toolbar;
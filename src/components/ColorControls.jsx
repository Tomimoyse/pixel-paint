import React, { useEffect, useRef } from 'react';

export function ColorControls({
  currentColor,
  isMenuOpen,
  onColorChange,
  onMenuClose,
  onMenuToggle,
  recentColors,
}) {
  const inputRef = useRef(null);
  const controlRef = useRef(null);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (!controlRef.current?.contains(event.target)) {
        onMenuClose();
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [onMenuClose]);

  return (
    <div id="colorControl" ref={controlRef}>
      <button id="colorBtn" onClick={() => inputRef.current?.click()} type="button">
        <span className="color-swatch" style={{ backgroundColor: currentColor }} />
      </button>

      <button
        aria-expanded={isMenuOpen}
        aria-label="Mostrar colores recientes"
        id="colorHistoryBtn"
        onClick={onMenuToggle}
        type="button"
      >
        ▾
      </button>

      {!isMenuOpen ? null : (
        <div id="colorMenu" aria-label="Colores recientes">
          <div id="recentColorsList">
            {recentColors.map((color) => (
              <button
                aria-label={`Usar color ${color}`}
                className="recent-color"
                key={color}
                onClick={() => {
                  onColorChange(color);
                  onMenuClose();
                }}
                type="button"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      )}

      <input
        aria-label="Seleccionar color"
        className="sr-only"
        onChange={(event) => {
          onColorChange(event.target.value);
          onMenuClose();
        }}
        ref={inputRef}
        type="color"
        value={currentColor}
      />
    </div>
  );
}
export default ColorControls;
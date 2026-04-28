import React, { useCallback, useReducer } from 'react';
import Toolbar from './components/Toolbar';
import Grid from './components/Grid';
import Modal from './components/Modal';
import { createInitialState, drawingReducer } from './state/drawingReducer';

export default function App() {
  const [state, dispatch] = useReducer(drawingReducer, undefined, createInitialState);

  const beginHistory = useCallback(() => {
    dispatch({ type: 'BEGIN_HISTORY' });
  }, []);

  const handleToolChange = useCallback((tool) => {
    dispatch({ type: 'SET_ACTIVE_TOOL', tool });
  }, []);

  const handleColorChange = useCallback((color) => {
    dispatch({ type: 'SET_CURRENT_COLOR', color });
  }, []);

  const handleColorMenuToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE_COLOR_MENU' });
  }, []);

  const handleColorMenuClose = useCallback(() => {
    dispatch({ type: 'CLOSE_COLOR_MENU' });
  }, []);

  const handleEraseSizeChange = useCallback((size) => {
    dispatch({ type: 'SET_ERASE_SIZE', size });
  }, []);

  const handleBrushStart = useCallback((index) => {
    beginHistory();
    dispatch({ type: 'BRUSH_CELL', index });
  }, [beginHistory]);

  const handleBrushContinue = useCallback((index) => {
    dispatch({ type: 'BRUSH_CELL', index });
  }, []);

  const handleFill = useCallback((index) => {
    beginHistory();
    dispatch({ type: 'FILL_CELL', index });
  }, [beginHistory]);

  const handleErase = useCallback((index) => {
    beginHistory();
    dispatch({ type: 'ERASE_CELL', index });
  }, [beginHistory]);

  const handleZoom = useCallback((index, origin, direction) => {
    beginHistory();
    dispatch({ type: 'ZOOM_CELL', index, origin, direction });
  }, [beginHistory]);

  const handleUndo = useCallback(() => {
    dispatch({ type: 'UNDO' });
  }, []);

  const handleRedo = useCallback(() => {
    dispatch({ type: 'REDO' });
  }, []);

  const handleReset = useCallback(() => {
    beginHistory();
    dispatch({ type: 'RESET_GRID' });
  }, [beginHistory]);

  const handleGridSizeSubmit = useCallback((nextSize) => {
    beginHistory();
    dispatch({ type: 'SET_GRID_SIZE', size: nextSize });
    dispatch({ type: 'CLOSE_SIZE_MODAL' });
  }, [beginHistory]);

  return (
    <>
      <Toolbar
        activeTool={state.activeTool}
        canRedo={state.future.length > 0}
        canUndo={state.past.length > 0}
        isColorMenuOpen={state.isColorMenuOpen}
        currentColor={state.currentColor}
        eraseSize={state.eraseSize}
        onColorChange={handleColorChange}
        onColorMenuClose={handleColorMenuClose}
        onColorMenuToggle={handleColorMenuToggle}
        onEraseSizeChange={handleEraseSizeChange}
        onOpenSizeModal={() => dispatch({ type: 'OPEN_SIZE_MODAL' })}
        onRedo={handleRedo}
        onReset={handleReset}
        onToolChange={handleToolChange}
        onUndo={handleUndo}
        recentColors={state.recentColors}
      />

      <Grid
        activeTool={state.activeTool}
        cells={state.cells}
        eraseSize={state.eraseSize}
        onBrushContinue={handleBrushContinue}
        onBrushStart={handleBrushStart}
        onErase={handleErase}
        onFill={handleFill}
        onZoom={handleZoom}
        size={state.size}
        transformOrigin={state.transformOrigin}
        zoomLevel={state.zoomLevel}
      />

      {state.isSizeModalOpen && (
        <Modal
          onSubmit={handleGridSizeSubmit}
        />
      )}
    </>
  );
}
import {
  applyEraseArea,
  clamp,
  createEmptyCells,
  floodFillCells,
  paintCell,
} from '../utils/drawing';

const HISTORY_LIMIT = 30;

function createSnapshot(state) {
  return {
    cells: state.cells,
    size: state.size,
    transformOrigin: state.transformOrigin,
    zoomLevel: state.zoomLevel,
  };
}

function pushPast(state) {
  return [...state.past, createSnapshot(state)].slice(-HISTORY_LIMIT);
}

function restoreSnapshot(state, snapshot) {
  return {
    ...state,
    cells: snapshot.cells,
    size: snapshot.size,
    transformOrigin: snapshot.transformOrigin,
    zoomLevel: snapshot.zoomLevel,
  };
}

export function createInitialState() {
  const initialColor = '#000000';

  return {
    activeTool: 'brush',
    cells: createEmptyCells(16),
    currentColor: initialColor,
    eraseSize: 1,
    isColorMenuOpen: false,
    isSizeModalOpen: false,
    future: [],
    past: [],
    recentColors: [initialColor],
    size: 16,
    transformOrigin: 'center center',
    zoomLevel: 1,
  };
}

export function drawingReducer(state, action) {
  switch (action.type) {
    case 'BEGIN_HISTORY':
    case 'PUSH_HISTORY':
      return {
        ...state,
        future: [],
        past: pushPast(state),
      };

    case 'SET_ACTIVE_TOOL':
      return {
        ...state,
        activeTool: action.tool ?? action.payload,
      };

    case 'OPEN_SIZE_MODAL':
      return {
        ...state,
        isSizeModalOpen: true,
      };

    case 'CLOSE_SIZE_MODAL':
      return {
        ...state,
        isSizeModalOpen: false,
      };

    case 'TOGGLE_COLOR_MENU':
      return {
        ...state,
        isColorMenuOpen: !state.isColorMenuOpen,
      };

    case 'CLOSE_COLOR_MENU':
      return {
        ...state,
        isColorMenuOpen: false,
      };

    case 'SET_CURRENT_COLOR':
    case 'SET_COLOR':
      return {
        ...state,
        currentColor: action.color ?? action.payload,
        isColorMenuOpen: false,
        recentColors: [action.color ?? action.payload, ...state.recentColors.filter((color) => color !== (action.color ?? action.payload))].slice(0, 5),
      };

    case 'SET_ERASE_SIZE':
      return {
        ...state,
        eraseSize: clamp(action.size ?? action.payload ?? 1, 1, 20),
      };

    case 'BRUSH_CELL':
      return {
        ...state,
        cells: paintCell(state.cells, action.index, state.currentColor),
      };

    case 'FILL_CELL':
    case 'FILL':
      return {
        ...state,
        cells: floodFillCells(state.cells, state.size, action.index ?? action.payload?.startIndex, state.currentColor),
      };

    case 'ERASE_CELL':
    case 'ERASE_AREA':
      return {
        ...state,
        cells: applyEraseArea(state.cells, state.size, action.index ?? action.payload?.centerIndex, state.eraseSize),
      };

    case 'ZOOM_CELL':
    case 'ZOOM_AT_CELL': {
      const direction = action.direction ?? action.payload?.direction;
      const origin = action.origin ?? action.payload?.origin;
      const zoomStep = action.payload?.zoomStep ?? 0.25;
      const zoomMin = action.payload?.zoomMin ?? 0.4;
      const zoomMax = action.payload?.zoomMax ?? 4;
      const nextZoomLevel = direction === 'in'
        ? clamp(state.zoomLevel + zoomStep, zoomMin, zoomMax)
        : clamp(state.zoomLevel - zoomStep, zoomMin, zoomMax);

      return {
        ...state,
        transformOrigin: origin ?? action.payload?.origin ?? state.transformOrigin,
        zoomLevel: nextZoomLevel,
      };
    }

    case 'RESET_GRID':
      return {
        ...state,
        cells: createEmptyCells(state.size),
        transformOrigin: 'center center',
        zoomLevel: 1,
      };

    case 'SET_GRID_SIZE':
    case 'SET_SIZE':
      return {
        ...state,
        cells: createEmptyCells(action.size ?? action.payload),
        size: action.size ?? action.payload,
      };

    case 'UNDO': {
      if (state.past.length === 0) {
        return state;
      }

      const previousSnapshot = state.past[state.past.length - 1];

      return restoreSnapshot(
        {
          ...state,
          future: [createSnapshot(state), ...state.future].slice(0, HISTORY_LIMIT),
          past: state.past.slice(0, -1),
        },
        previousSnapshot,
      );
    }

    case 'REDO': {
      if (state.future.length === 0) {
        return state;
      }

      const nextSnapshot = state.future[0];

      return restoreSnapshot(
        {
          ...state,
          future: state.future.slice(1),
          past: pushPast(state),
        },
        nextSnapshot,
      );
    }

    default:
      return state;
  }
}
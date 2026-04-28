export function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

export function createEmptyCells(size) {
  return Array.from({ length: size * size }, () => '');
}

export function getCellColor(color) {
  return color || 'rgb(255, 255, 255)';
}

export function paintCell(cells, index, color) {
  const nextCells = [...cells];
  nextCells[index] = color;
  return nextCells;
}

export function floodFillCells(cells, size, startIndex, newColor) {
  const targetColor = getCellColor(cells[startIndex]);

  if (targetColor === newColor) {
    return cells;
  }

  const nextCells = [...cells];
  const queue = [startIndex];
  const visited = new Set();

  while (queue.length > 0) {
    const index = queue.shift();

    if (visited.has(index)) {
      continue;
    }

    visited.add(index);

    if (getCellColor(nextCells[index]) !== targetColor) {
      continue;
    }

    nextCells[index] = newColor;

    const row = Math.floor(index / size);
    const col = index % size;

    if (row > 0) queue.push(index - size);
    if (row < size - 1) queue.push(index + size);
    if (col > 0) queue.push(index - 1);
    if (col < size - 1) queue.push(index + 1);
  }

  return nextCells;
}

export function getEraseAreaIndices(size, eraseSize, centerIndex) {
  const row = Math.floor(centerIndex / size);
  const col = centerIndex % size;
  const radiusBefore = Math.floor((eraseSize - 1) / 2);
  const radiusAfter = eraseSize - radiusBefore - 1;
  const startRow = Math.max(0, row - radiusBefore);
  const endRow = Math.min(size - 1, row + radiusAfter);
  const startCol = Math.max(0, col - radiusBefore);
  const endCol = Math.min(size - 1, col + radiusAfter);
  const indices = [];

  for (let currentRow = startRow; currentRow <= endRow; currentRow += 1) {
    for (let currentCol = startCol; currentCol <= endCol; currentCol += 1) {
      indices.push(currentRow * size + currentCol);
    }
  }

  return indices;
}

export function applyEraseArea(cells, size, centerIndex, eraseSize) {
  const nextCells = [...cells];

  getEraseAreaIndices(size, eraseSize, centerIndex).forEach((index) => {
    nextCells[index] = '';
  });

  return nextCells;
}

export function calculateZoomOrigin(gridElement, cellElement) {
  const cellRect = cellElement.getBoundingClientRect();
  const gridRect = gridElement.getBoundingClientRect();
  const originX = ((cellRect.left + cellRect.width / 2 - gridRect.left) / gridRect.width) * 100;
  const originY = ((cellRect.top + cellRect.height / 2 - gridRect.top) / gridRect.height) * 100;

  return `${originX}% ${originY}%`;
}
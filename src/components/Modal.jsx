import React, { useState } from 'react';

export function Modal({ onSubmit }) {
  const [value, setValue] = useState('');

  return (
    <div aria-hidden="true" id="modal">
      <div className="modal-content">
        <input
          min="2"
          max="100"
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ej: 16"
          type="number"
          value={value}
        />
        <button
          onClick={() => {
            const nextSize = Number.parseInt(value, 10);

            if (nextSize >= 2 && nextSize <= 100) {
              onSubmit(nextSize);
            }
          }}
          type="button"
        >
          Aplicar
        </button>
      </div>
    </div>
  );
}
export default Modal;
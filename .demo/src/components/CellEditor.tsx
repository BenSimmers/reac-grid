import React from 'react';

interface Props {
  cell: { id: string; rowSpan?: number; colSpan?: number };
  onSpanChange: (type: 'rowSpan' | 'colSpan', value: string) => void;
  onDeselect: () => void;
}

/**
 * Cell Editor Component
 * Allows someone to click on a cell and edit its rowSpan and colSpan properties. 
 */
export const CellEditor: React.FC<Props> = ({ cell, onSpanChange, onDeselect }) => (
  <div className="p-4 border border-gray-200 my-4 bg-gray-50 rounded-lg">
    <h4 className="text-lg font-semibold mb-4">Edit Cell: {cell.id.substring(0, 10)}...</h4>
    <div className="flex gap-4 items-center">
      <div>
        <label htmlFor="rowSpanInput" className="block text-sm font-medium mb-1">Row Span:</label>
        <input
          id="rowSpanInput"
          type="number"
          min="1"
          value={cell.rowSpan || 1}
          onChange={(e) => onSpanChange('rowSpan', e.target.value)}
          className="w-16 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label htmlFor="colSpanInput" className="block text-sm font-medium mb-1">Col Span:</label>
        <input
          id="colSpanInput"
          type="number"
          min="1"
          value={cell.colSpan || 1}
          onChange={(e) => onSpanChange('colSpan', e.target.value)}
          className="w-16 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button onClick={onDeselect} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">Deselect</button>
    </div>
  </div>
);

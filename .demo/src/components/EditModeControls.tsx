import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
  isEditMode: boolean;
  toggleEditMode: () => void;
  handleAddCell: () => void;
  gridTemplateColumns: string;
  onGridTemplateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  gridTemplateRows?: string;
  onGridRowsChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  gridGap?: string;
  onGridGapChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  selectedCell?: { id: string; rowSpan?: number; colSpan?: number; componentType?: string };
  onSpanChange?: (type: 'rowSpan' | 'colSpan', value: string) => void;
  onComponentTypeChange?: (cellId: string, componentType: string | undefined) => void;
  onDeselect?: () => void;
  componentTypes?: Array<{ type: string; label: string }>;
}

export const EditModeControls: React.FC<Props> = ({
  isEditMode,
  toggleEditMode,
  handleAddCell,
  gridTemplateColumns,
  onGridTemplateChange,
  gridTemplateRows,
  onGridRowsChange,
  gridGap,
  onGridGapChange,
  selectedCell,
  onSpanChange,
  onComponentTypeChange,
  onDeselect,
  componentTypes
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Helper to generate common presets
  const applyPreset = (preset: string) => {
    const event = { target: { value: preset } } as React.ChangeEvent<HTMLInputElement>;
    onGridTemplateChange(event);
  };

  return (
    <>
      <div className="bg-white shadow-md p-4 mb-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b">
        <div className="flex gap-2">
          <button
            onClick={toggleEditMode}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            {isEditMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
          </button>
          {isEditMode && (
            <>
              <button
                onClick={handleAddCell}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Add Empty Cell
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
              >
                Configure Grid
              </button>
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-sm flex justify-end z-50 pointer-events-none">
          <div className="bg-white shadow-2xl rounded-l-lg p-6 w-96 max-h-screen overflow-y-auto border-l-4 border-blue-500 pointer-events-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Grid Configuration</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition"
              >
                ×
              </button>
            </div>

            {/* Grid Columns Config */}
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Grid Columns</h3>
              <div className="flex items-center gap-2 mb-2">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-2 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                >
                  {showAdvanced ? 'Simple' : 'Advanced'}
                </button>
              </div>
              {showAdvanced ? (
                <input
                  type="text"
                  value={gridTemplateColumns}
                  onChange={onGridTemplateChange}
                  placeholder="e.g., 1fr 2fr 1fr"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => applyPreset('1fr')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">1 Column</button>
                  <button onClick={() => applyPreset('1fr 1fr')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">2 Equal</button>
                  <button onClick={() => applyPreset('1fr 1fr 1fr')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">3 Equal</button>
                  <button onClick={() => applyPreset('2fr 1fr')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">2:1 Ratio</button>
                  <button onClick={() => applyPreset('1fr 2fr 1fr')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">1:2:1 Ratio</button>
                  <button onClick={() => applyPreset('repeat(3, 1fr)')} className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200">3 Repeat</button>
                </div>
              )}
            </div>

            {/* Grid Rows Config */}
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Grid Rows</h3>
              <input
                type="text"
                value={gridTemplateRows || ''}
                onChange={onGridRowsChange}
                placeholder="e.g., 100px auto 1fr"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Grid Styling */}
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Grid Styling</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Gap:</label>
                  <input
                    type="text"
                    value={gridGap || ''}
                    onChange={onGridGapChange}
                    placeholder="e.g., 10px"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Cell Editor */}
            {selectedCell && (
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Edit Selected Cell: {selectedCell.id.substring(0, 10)}...</h3>
                
                {/* Component Type Selector */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Component Type:</label>
                  <select
                    value={selectedCell.componentType || ''}
                    onChange={(e) => onComponentTypeChange?.(selectedCell.id, e.target.value || undefined)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Empty Cell</option>
                    {componentTypes?.map((comp) => (
                      <option key={comp.type} value={comp.type}>
                        {comp.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Row Span:</label>
                    <input
                      type="number"
                      min="1"
                      value={selectedCell.rowSpan || 1}
                      onChange={(e) => onSpanChange?.('rowSpan', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Col Span:</label>
                    <input
                      type="number"
                      min="1"
                      value={selectedCell.colSpan || 1}
                      onChange={(e) => onSpanChange?.('colSpan', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <button
                  onClick={onDeselect}
                  className="mt-4 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                >
                  Deselect Cell
                </button>
              </div>
            )}

            {!selectedCell && (
              <p className="text-gray-500 text-sm">Select a cell to edit its properties.</p>
            )}

            <div className="flex justify-between gap-2 mt-6">
              <button
                onClick={() => {
                  // Reset to defaults
                  applyPreset('1fr 1fr');
                  onGridRowsChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
                  onGridGapChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
                  toast.success('Configuration reset!');
                }}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                Reset
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  toast.success('Configuration saved!');
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


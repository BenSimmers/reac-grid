import React from 'react';
import { useGrid } from '../useGrid'; // Import useGrid to access context
import { type ComponentConfig } from '../GridContext'; // Import ComponentConfig for typing

// ComponentPalette for string-based component types
export const ComponentPalette = (): React.ReactElement | null => {
  const { componentTypes } = useGrid();

  const handleDragStart = React.useCallback((e: React.DragEvent<HTMLDivElement>, componentType: string) => {
    e.dataTransfer.setData('componentType', componentType);
    e.dataTransfer.effectAllowed = 'copy';
  }, []);

  // If componentTypes is not available or empty, don't render the palette
  if (!componentTypes || componentTypes.length === 0) {
    return null;
  }

  return (
    <div className="p-4 border-r border-gray-300 mr-4">
      <h3 className="text-lg font-semibold mb-4">Components</h3>
      {componentTypes.map((comp: ComponentConfig<string>) => (
        <div
          key={comp.type}
          draggable
          onDragStart={(e) => handleDragStart(e, comp.type)}
          className="p-3 mb-2 border border-gray-200 cursor-grab bg-gray-50 rounded-lg hover:bg-gray-100 transition"
        >
          {comp.label}
        </div>
      ))}
    </div>
  );
}

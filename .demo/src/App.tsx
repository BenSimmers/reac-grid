import React from 'react';
import './App.css';
import { GridProvider, type ComponentConfig, type GridCell } from './GridContext';
import { useGrid } from './useGrid';
import { ComponentPalette } from './components/ComponentPalette';
import { Grid } from './components/Grid';
import { EditModeControls } from './components/EditModeControls';
import { DeleteZone } from './components/DeleteZone';
import toast, { Toaster } from 'react-hot-toast';


type useLayoutReturnType = {
  selectedCell: GridCell<string> | undefined;
  handleGridTemplateChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleSpanChange: (type: "rowSpan" | "colSpan", value: string) => void
};

const useLayout = (): useLayoutReturnType => {
  const {
    selectedCellId,
    gridLayout,
    updateCellSpans,
    updateGridTemplateColumns,
  } = useGrid();

  const selectedCell = React.useMemo(() =>
    gridLayout.cells.find(cell => cell.id === selectedCellId), [gridLayout.cells, selectedCellId]);

  const handleGridTemplateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateGridTemplateColumns(e.target.value);
  };

  const handleSpanChange = (type: 'rowSpan' | 'colSpan', value: string) => {
    if (selectedCellId) {
      const numericValue = parseInt(value, 10);
      if (!isNaN(numericValue) && numericValue > 0) {
        updateCellSpans(selectedCellId, { [type]: numericValue });
        toast.success(`${type} updated to ${numericValue}!`);
      }
    }
  };

  return { selectedCell, handleGridTemplateChange, handleSpanChange };

}

function App() {
  const {
    isEditMode,
    toggleEditMode,
    handleAddCell,
    handleDragOver,
    handleDrop,
    gridLayout,
    setSelectedCellId,
    updateGridTemplateRows,
    updateGridGap,
    updateCellComponentType,
    componentTypes
  } = useGrid();

  const { selectedCell, handleGridTemplateChange, handleSpanChange } = useLayout();

  // Enhanced handlers with toasts
  const handleAddCellWithToast = () => {
    handleAddCell();
    toast.success('Cell added successfully!');
  };

  const handleGridRowsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateGridTemplateRows(e.target.value);
  };

  const handleGridGapChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateGridGap(e.target.value);
  };

  const handleComponentTypeChange = (cellId: string, componentType: string | undefined) => {
    updateCellComponentType(cellId, componentType as 'WidgetA' | 'GadgetB' | undefined);
    toast.success(componentType ? `Component changed to ${componentType}!` : 'Cell cleared!');
  };

  const handleDeleteDrop = (e: React.DragEvent<HTMLDivElement>) => {
    handleDrop(e, 'delete-zone-target');
    toast.success('Cell deleted!');
  };

  return (
    <>
      <Toaster position="top-right" />
      <EditModeControls
        isEditMode={isEditMode}
        toggleEditMode={toggleEditMode}
        handleAddCell={handleAddCellWithToast}
        gridTemplateColumns={gridLayout.gridTemplateColumns ?? "no template"}
        onGridTemplateChange={handleGridTemplateChange}
        gridTemplateRows={gridLayout.gridTemplateRows}
        onGridRowsChange={handleGridRowsChange}
        gridGap={gridLayout.gap}
        onGridGapChange={handleGridGapChange}
        selectedCell={selectedCell}
        onSpanChange={handleSpanChange}
        onComponentTypeChange={handleComponentTypeChange}
        onDeselect={() => setSelectedCellId(null)}
        componentTypes={componentTypes}
      />

      {/* Removed CellEditor from here as it's now in the modal */}

      <div className="min-h-screen bg-gray-50 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {isEditMode && <ComponentPalette />}
          <div className="flex-1">
            <Grid />
          </div>
        </div>

        {isEditMode && (
          <DeleteZone
            onDragOver={handleDragOver}
            onDrop={handleDeleteDrop}
          />
        )}
      </div>
    </>
  );
}

const AppWithProvider = () => {
  const myCustomComponentTypes: ComponentConfig<'WidgetA' | 'GadgetB'>[] = [
    { type: 'WidgetA', label: 'My Widget A', defaultContent: <div>Widget A Content</div> },
    { type: 'GadgetB', label: 'Cool Gadget B', defaultContent: <button>Activate Gadget</button> },
  ];

  return (
    <GridProvider componentTypes={myCustomComponentTypes}>
      <App />
    </GridProvider>
  );
}

export default AppWithProvider;

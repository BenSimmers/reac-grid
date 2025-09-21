import React, { useCallback, useState, type ReactNode } from 'react';

export type GridCell<T extends string = string> = {
  id: string;
  content: React.ReactNode;
  rowSpan?: number;
  colSpan?: number;
  style?: React.CSSProperties;
  className?: string;
  componentType?: T;
  componentValue?: string;
  onClick?: () => void;
};

export type ComponentConfig<T extends string = string> = {
  type: T;
  label: string;
  defaultContent: React.ReactNode;
};

export type GridLayout<T extends string = string> = {
  id: string;
  cells: GridCell<T>[];
  style?: React.CSSProperties;
  className?: string;
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  gap?: string;
};

export interface GridContextState<T extends string = string> {
  gridLayout: GridLayout<T>;
  isEditMode: boolean;
  draggedItemId: string | null;
  selectedCellId: string | null;
  updateCellComponentType: (cellId: string, componentType: T | undefined) => void;
  updateCellSpans: (cellId: string, spans: { rowSpan?: number; colSpan?: number }) => void;
  updateGridTemplateColumns: (template: string) => void;
  updateGridTemplateRows: (template: string) => void;
  updateGridGap: (gap: string) => void;
  setGridLayout: React.Dispatch<React.SetStateAction<GridLayout<T>>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  setDraggedItemId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedCellId: React.Dispatch<React.SetStateAction<string | null>>;
  handleDragStart: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
  handleDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>, targetId: string) => void;
  handleDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  toggleEditMode: () => void;
  handleAddCell: (content?: React.ReactNode) => void;
  deleteCell: (cellId: string) => void;
  componentTypes: ComponentConfig<T>[];
}

// eslint-disable-next-line react-refresh/only-export-components , @typescript-eslint/no-explicit-any
export const GridContext = React.createContext<GridContextState<any> | undefined>(undefined);
// Optionally, export a default context for string usage:
export const StringGridContext = GridContext as React.Context<GridContextState<string> | undefined>;

const initialGridLayout: GridLayout = { // This will implicitly be GridLayout<string>
  id: 'main-grid',
  cells: [
    {
      id: 'cell-1',
      content: <div>Cell 1</div>,
      rowSpan: 1,
      colSpan: 1,
      className: 'grid-cell',
      onClick: () => console.log('Cell 1 clicked'),
    },
    {
      id: 'cell-2',
      content: <div>Cell 2</div>,
      rowSpan: 1,
      colSpan: 1,
      className: 'grid-cell',
    },
    {
      id: 'cell-3',
      content: <div>Cell 3</div>,
      rowSpan: 2,
      colSpan: 1,
      className: 'grid-cell',
    },
    {
      id: 'cell-4',
      content: <div>Cell 4</div>,
      rowSpan: 1,
      colSpan: 1,
      className: 'grid-cell',
    },
  ],
  gridTemplateColumns: 'repeat(2fr, 1fr)',
};

// Make GridProvider generic
export const GridProvider = <T extends string>({ children, componentTypes }: { children: ReactNode; componentTypes: ComponentConfig<T>[] }) => {
  const [gridLayout, setGridLayout] = useState<GridLayout<T>>(initialGridLayout as GridLayout<T>); // Cast initial layout
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [selectedCellId, setSelectedCellId] = useState<string | null>(null);

  const updateCellComponentValue = (cellId: string, newValue: string) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      cells: prevLayout.cells.map(cell =>
        cell.id === cellId ? { ...cell, componentValue: newValue } : cell
      ),
    }));
  };

  const updateCellComponentType = useCallback((cellId: string, componentType: T | undefined) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      cells: prevLayout.cells.map(cell => {
        if (cell.id === cellId) {
          if (componentType) {
            const componentConfig = componentTypes.find(comp => comp.type === componentType);
            return {
              ...cell,
              componentType,
              content: componentConfig ? componentConfig.defaultContent : cell.content,
              componentValue: ''
            };
          } else {
            return {
              ...cell,
              componentType: undefined,
              content: <div>Empty Cell</div>,
              componentValue: undefined
            };
          }
        }
        return cell;
      }),
    }));
  }, [componentTypes]);

  const updateCellSpans = (cellId: string, spans: { rowSpan?: number; colSpan?: number }) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      cells: prevLayout.cells.map(cell =>
        cell.id === cellId
          ? {
            ...cell,
            rowSpan: spans.rowSpan !== undefined ? Math.max(1, spans.rowSpan) : cell.rowSpan,
            colSpan: spans.colSpan !== undefined ? Math.max(1, spans.colSpan) : cell.colSpan,
          }
          : cell
      ),
    }));
  };

  const updateGridTemplateColumns = (template: string) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      gridTemplateColumns: template,
    }));
  };

  const updateGridTemplateRows = (template: string) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      gridTemplateRows: template,
    }));
  };

  const updateGridGap = (gap: string) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      gap: gap,
    }));
  };

  const deleteCell = useCallback((cellId: string) => {
    setGridLayout(prevLayout => ({
      ...prevLayout,
      cells: prevLayout.cells.filter(cell => cell.id !== cellId),
    }));
  }, [setGridLayout]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    setDraggedItemId(id);
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', id);
    }
    e.currentTarget.classList.add('dragging');
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Necessary to allow dropping
    const componentType = e.dataTransfer.types.includes('componenttype'); // Check if dragging a new component
    if (componentType) {
      e.dataTransfer.dropEffect = 'copy'; // Show copy cursor for new components
    } else {
      e.dataTransfer.dropEffect = 'move'; // Show move cursor for existing cells
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>, targetId: string) => {
    e.preventDefault();
    const newComponentTypeFromPalette = e.dataTransfer.getData('componentType') as T; // Cast to T
    const currentDraggedCellId = draggedItemId; // Capture draggedItemId before it might be cleared

    if (targetId === 'delete-zone-target' && currentDraggedCellId) {
      deleteCell(currentDraggedCellId);
      setDraggedItemId(null); // Clear dragged item
      const draggingElement = document.querySelector('.dragging');
      if (draggingElement) {
        draggingElement.classList.remove('.dragging');
      }
      return; // Stop further processing for delete drop
    }

    if (newComponentTypeFromPalette) {
      // Dropping a new component from the palette
      const componentConfig = componentTypes.find(comp => comp.type === newComponentTypeFromPalette);
      if (componentConfig) {
        setGridLayout(prevLayout => {
          const newCells = prevLayout.cells.map(cell => {
            if (cell.id === targetId) {
              // Ensure componentType is correctly typed as T
              let updatedCell: GridCell<T> = { ...cell, content: componentConfig.defaultContent, componentType: componentConfig.type };
              if ('componentValue' in updatedCell) {
                updatedCell = { ...updatedCell, componentValue: '' };
              }
              return updatedCell;
            }
            return cell;
          });
          return { ...prevLayout, cells: newCells };
        });
      }
      setDraggedItemId(null); // Ensure draggedItemId is cleared for new component drops
    } else if (draggedItemId && draggedItemId !== targetId) {
      // Reordering existing cells (original logic)
      setGridLayout((prevLayout) => {
        const newCells = Array.from(prevLayout.cells);
        const draggedItemIndex = newCells.findIndex(cell => cell.id === draggedItemId);
        const targetItemIndex = newCells.findIndex(cell => cell.id === targetId);

        if (draggedItemIndex === -1 || targetItemIndex === -1) return prevLayout;

        const [draggedItem] = newCells.splice(draggedItemIndex, 1);
        newCells.splice(targetItemIndex, 0, draggedItem);

        return { ...prevLayout, cells: newCells };
      });
    } else {
      // Dropped on itself or invalid drop, ensure dragging class is removed if it wasn't handled by handleDragEnd
      const draggingElement = document.querySelector('.dragging');
      if (draggingElement) {
        draggingElement.classList.remove('dragging');
      }
      setDraggedItemId(null); // Reset dragged item ID
    }
  }, [draggedItemId, componentTypes, deleteCell]);

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('dragging');
    setDraggedItemId(null); // Always reset dragged item on drag end
  };

  const toggleEditMode = useCallback(() => {
    setIsEditMode(!isEditMode);
    if (isEditMode) { // When exiting edit mode
      setSelectedCellId(null); // Clear selected cell
    }
  }, [isEditMode]);

  const handleAddCell = useCallback((content?: React.ReactNode) => { // Updated signature
    setGridLayout((prevLayout) => {
      const newCellId = `cell-${Date.now()}`;
      const newCell: GridCell<T> = { // Use GridCell<T>
        id: newCellId,
        content: content || <div>Empty Cell</div>,
        rowSpan: 1,
        colSpan: 1,
        style: {},
        className: 'grid-cell',
        componentType: undefined, // This will be T | undefined
        componentValue: undefined,
      };
      return {
        ...prevLayout,
        cells: [...prevLayout.cells, newCell],
      };
    });
  }, [setGridLayout]);

  const valueObject = React.useMemo(() => ({
    gridLayout,
    isEditMode,
    draggedItemId,
    selectedCellId,
    setGridLayout,
    setIsEditMode,
    setDraggedItemId,
    setSelectedCellId,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    toggleEditMode,
    handleAddCell,
    updateCellComponentValue,
    updateCellComponentType,
    updateCellSpans,
    updateGridTemplateColumns,
    updateGridTemplateRows,
    updateGridGap,
    deleteCell,
    componentTypes,
  }), [gridLayout, isEditMode, draggedItemId, selectedCellId, handleDrop, toggleEditMode, handleAddCell, deleteCell, componentTypes, updateCellComponentType]);


  return (
    <GridContext.Provider
      value={valueObject}
    >
      {children}
    </GridContext.Provider>
  );
};


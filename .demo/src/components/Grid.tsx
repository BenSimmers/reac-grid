import React from 'react';
import { useGrid } from '../useGrid';
import { componentTypes } from '../config';
import toast from 'react-hot-toast';

interface EditableProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

type DivWrapperProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

const DivWrapper: React.FC<DivWrapperProps> = ({ children, ...props }) =>
  <div {...props}>
    {children}
  </div>


export const Grid: React.FC = () => {
  const {
    gridLayout: layout,
    isEditMode,
    selectedCellId,
    setSelectedCellId,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    // updateCellComponentValue,
    updateCellComponentType,
  } = useGrid();

  const handleCellClick = (cellId: string) => {
    if (isEditMode) {
      setSelectedCellId(selectedCellId === cellId ? null : cellId); // Toggle selection
    }
    const cell = layout.cells.find(c => c.id === cellId);
    if (cell?.onClick && !isEditMode) { // Only call original onClick if not in edit mode (or based on desired behavior)
      cell.onClick();
    }
  };

  return (
    <div
      id={layout.id}
      className={`grid-container bg-white shadow-lg rounded-lg p-4 min-h-[400px] relative ${layout.className || ''}`.trim()}
      style={{ 
        ...layout.style, 
        gridTemplateColumns: layout.gridTemplateColumns,
        gridTemplateRows: layout.gridTemplateRows,
        gap: layout.gap
      }}
      onDragOver={isEditMode ? handleDragOver : undefined}
    >
      {layout.cells.map((cell) => {
        const componentConfig = componentTypes.find(ct => ct.type === cell.componentType);
        let contentToRender: React.ReactNode = cell.content; // Default to existing cell content

        if (isEditMode && componentConfig && React.isValidElement(componentConfig.defaultContent)) {
          const originalElement = componentConfig.defaultContent; // This is a React.ReactElement

          const originalProps = originalElement.props as Partial<EditableProps> & Record<string, unknown>;

          if (
            Object.prototype.hasOwnProperty.call(originalProps, 'value') &&
            typeof originalProps.onChange === 'function'
          ) {
            contentToRender = React.cloneElement(
              originalElement as React.ReactElement<EditableProps & Record<string, unknown>>,
              {
                ...originalProps,
                value: cell.componentValue ?? '',
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  // updateCellComponentValue(cell.id, e.target.value);
                  updateCellComponentType(cell.id, e.target.value);
                  toast.success('Cell type updated!');
                },
              }
            );
          } else {
            contentToRender = cell.content;
          }
        } else if (isEditMode && cell.componentType && !componentConfig) {
          contentToRender = cell.content;
        }

        const isSelected = isEditMode && selectedCellId === cell.id;
        const isPlaceholderInEditMode = isEditMode && !cell.componentType;

        const baseStyle = { ...cell.style };

        let currentBgColor = baseStyle.backgroundColor;
        let currentBorder = baseStyle.border;

        if (isPlaceholderInEditMode) {
          currentBgColor = '#e8e8e8'; // A light gray for empty placeholder background
          currentBorder = '2px dotted #b0b0b0'; // A dotted border for empty placeholder
        }

        let currentBoxShadow = baseStyle.boxShadow || 'none'; // Default shadow
        if (isSelected) {
          // currentBorder = '2px solid red';

          currentBorder = '2px solid #5CAB7D';
          currentBoxShadow = '';
          // give it some shaking animation to indicate edit mode
          // currentBoxShadow = '0 0 5px #5CAB7D';

        }

        const cellStyle = {
          gridRow: `span ${cell.rowSpan || 1}`,
          gridColumn: `span ${cell.colSpan || 1}`,
          ...baseStyle,
          backgroundColor: currentBgColor,
          border: currentBorder,
          boxShadow: currentBoxShadow,
          cursor: isEditMode ? 'grab' : (cell.onClick ? 'pointer' : 'default'),
        };

        return (

          <DivWrapper
            key={cell.id}
            onClick={() => handleCellClick(cell.id)}
            draggable={isEditMode}
            onDragStart={isEditMode ? (e) => handleDragStart(e, cell.id) : undefined}
            onDragOver={isEditMode ? handleDragOver : undefined}
            onDrop={isEditMode ? (e) => handleDrop(e, cell.id) : undefined}
            onDragEnd={isEditMode ? handleDragEnd : undefined}
            style={cellStyle}
            className={`grid-cell p-4 rounded-lg transition-all duration-200 hover:shadow-md ${cell.className || ''}`.trim()}
          >

            {contentToRender}
          </DivWrapper>
        );
      })}
    </div>
  );
}

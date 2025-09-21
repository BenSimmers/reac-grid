import React from 'react';

interface Props {
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
    labelText?: string;
}

export const DeleteZone: React.FC<Props> = ({ onDragOver, onDrop, labelText = "Drag cell here to delete" }) => (
    <div
        id="delete-zone-target"
        onDragOver={onDragOver}
        onDrop={onDrop}
        className="mt-5 p-4 border-2 border-dashed border-red-500 rounded-lg text-center bg-red-100"
    >
        {labelText}
    </div>
);


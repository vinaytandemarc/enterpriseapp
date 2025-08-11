import React from 'react';
import Button from '../../ui/Button/Button';
import { X } from 'lucide-react';

const ColumnTag = ({ 
  column, 
  onRemove, 
  className = '' 
}) => {
  const containerClasses = `
    flex items-center gap-2 bg-white px-3 py-1 rounded border 
    ${className}
  `.trim();

  return (
    <div className={containerClasses}>
      <span className="text-sm">{column.header}</span>
      <span className="text-xs text-gray-500">({column.type})</span>
      <Button
        variant="icon"
        size="icon"
        onClick={() => onRemove(column.id)}
        className="text-red-500 hover:text-red-700 ml-1"
        title={`Remove ${column.header} column`}
      >
        <X size={14} />
      </Button>
    </div>
  );
};

export default ColumnTag; 
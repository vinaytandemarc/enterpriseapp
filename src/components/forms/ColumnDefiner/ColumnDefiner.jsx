import React, { useState } from 'react';
import Button from '../../ui/Button/Button';
import Input from '../../ui/Input/Input';
import Select from '../../ui/Select/Select';
import ColumnTag from '../ColumnTag/ColumnTag';
import { Plus } from 'lucide-react';

const ColumnDefiner = ({ 
  columns, 
  onAddColumn, 
  onRemoveColumn, 
  className = '' 
}) => {
  const [newColumnName, setNewColumnName] = useState('');
  const [newColumnType, setNewColumnType] = useState('text');

  const columnTypeOptions = [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'date', label: 'Date' },
    { value: 'select', label: 'Select' },
    { value: 'boolean', label: 'Boolean' },
  ];

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      onAddColumn({
        id: newColumnName.toLowerCase().replace(/\s+/g, '_'),
        header: newColumnName,
        type: newColumnType,
      });
      setNewColumnName('');
      setNewColumnType('text');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddColumn();
    }
  };

  const containerClasses = `mb-6 p-4 border rounded-lg bg-gray-50 ${className}`;

  return (
    <div className={containerClasses}>
      <h3 className="text-lg font-semibold mb-3">Column Configuration</h3>

      {/* Add Column Form */}
      <div className="flex gap-3 mb-4">
        <Input
          type="text"
          placeholder="Column name"
          value={newColumnName}
          onChange={(e) => setNewColumnName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1"
        />
        <Select
          value={newColumnType}
          onChange={(e) => setNewColumnType(e.target.value)}
          options={columnTypeOptions}
          className="min-w-[120px]"
        />
        <Button
          variant="primary"
          onClick={handleAddColumn}
          disabled={!newColumnName.trim()}
          icon={Plus}
        >
          Add Column
        </Button>
      </div>

      {/* Column Tags */}
      <div className="flex flex-wrap gap-2">
        {columns.map((column) => (
          <ColumnTag
            key={column.id}
            column={column}
            onRemove={onRemoveColumn}
          />
        ))}
      </div>
    </div>
  );
};

export default ColumnDefiner; 
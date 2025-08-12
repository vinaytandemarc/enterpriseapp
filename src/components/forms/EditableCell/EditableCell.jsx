import React, { useState, useEffect } from 'react';
import Input from '../../ui/Input/Input';
import Select from '../../ui/Select/Select';
import Checkbox from '../../ui/Checkbox/Checkbox';
import { toInputDateValue, fromInputDateValue } from '../../../utils/dateUtils';

const EditableCell = ({ 
  value, 
  type = 'text', 
  columnId, 
  onUpdate, 
  options = [],
  className = '' 
}) => {
  // Initialize with the prop value and update when it changes
  const [localValue, setLocalValue] = useState(value || '');

  // Update local value when the value prop changes (e.g., when switching rows)
  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleChange = (newValue) => {
    setLocalValue(newValue);
    onUpdate(columnId, newValue);
  };

  const handleInputChange = (e) => {
    handleChange(e.target.value);
  };

  const handleCheckboxChange = (e) => {
    handleChange(e.target.checked);
  };

  const getSelectOptions = () => {
    if (options.length > 0) return options;
    // Default options for demo
    return [
      { value: 'Option 1', label: 'Option 1' },
      { value: 'Option 2', label: 'Option 2' },
      { value: 'Option 3', label: 'Option 3' },
    ];
  };

  const containerClasses = `min-w-[120px] ${className}`;

  switch (type) {
    case 'select':
      return (
        <div className={containerClasses}>
          <Select
            value={localValue}
            onChange={handleInputChange}
            options={getSelectOptions()}
            placeholder="Select an option"
            size="sm"
          />
        </div>
      );

    case 'boolean':
      return (
        <div className={containerClasses}>
          <Checkbox
            checked={localValue === true || localValue === 'true'}
            onChange={handleCheckboxChange}
            size="sm"
          />
        </div>
      );

    case 'number':
      return (
        <div className={containerClasses}>
          <Input
            type="number"
            value={localValue}
            onChange={handleInputChange}
            size="sm"
          />
        </div>
      );

    case 'date': {
      const inputValue = toInputDateValue(localValue) || localValue || ''
      return (
        <div className={containerClasses}>
          <Input
            type="date"
            value={inputValue}
            onChange={(e) => {
              const isoVal = e.target.value
              const displayVal = fromInputDateValue(isoVal) || isoVal
              handleChange(displayVal)
            }}
            size="sm"
          />
        </div>
      );
    }

    default: // text
      return (
        <div className={containerClasses}>
          <Input
            type="text"
            value={localValue}
            onChange={handleInputChange}
            size="sm"
          />
        </div>
      );
  }
};

export default EditableCell; 
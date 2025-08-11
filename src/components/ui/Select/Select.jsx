import React from 'react';

const Select = ({ 
  value, 
  onChange, 
  options = [], 
  placeholder = 'Select an option', 
  disabled = false, 
  className = '', 
  size = 'md',
  error = false,
  ...props 
}) => {
  const baseClasses = 'border rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white';
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };
  
  const stateClasses = {
    normal: 'border-gray-300 focus:border-blue-500',
    error: 'border-red-300 focus:border-red-500 focus:ring-red-500',
    disabled: 'bg-gray-100 cursor-not-allowed opacity-50',
  };
  
  const getStateClass = () => {
    if (disabled) return stateClasses.disabled;
    if (error) return stateClasses.error;
    return stateClasses.normal;
  };
  
  const selectClasses = `
    ${baseClasses} 
    ${sizeClasses[size]} 
    ${getStateClass()} 
    ${className}
  `.trim();
  
  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={selectClasses}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option, index) => (
        <option key={index} value={option.value || option}>
          {option.label || option}
        </option>
      ))}
    </select>
  );
};

export default Select; 
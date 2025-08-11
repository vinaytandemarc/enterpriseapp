import React from 'react';

const Checkbox = ({ 
  checked = false, 
  onChange, 
  disabled = false, 
  className = '', 
  size = 'md',
  label,
  ...props 
}) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };
  
  const checkboxClasses = `
    ${sizeClasses[size]} 
    text-blue-600 
    border-gray-300 
    rounded 
    focus:ring-blue-500 
    focus:ring-2 
    transition-colors
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim();
  
  const CheckboxComponent = (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className={checkboxClasses}
      {...props}
    />
  );
  
  if (label) {
    return (
      <label className={`flex items-center gap-2 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
        {CheckboxComponent}
        <span className={`text-sm ${disabled ? 'text-gray-400' : 'text-gray-700'}`}>
          {label}
        </span>
      </label>
    );
  }
  
  return CheckboxComponent;
};

export default Checkbox; 
import React from 'react';
import Button from '../../ui/Button/Button';
import { Edit, Trash2, Check, X, FileEdit } from 'lucide-react';

const ActionButtons = ({ 
  isEditing = false, 
  onEdit, 
  onModalEdit,
  onDelete, 
  onSave, 
  onCancel, 
  className = '' 
}) => {
  const containerClasses = `flex gap-2 ${className}`;

  if (isEditing) {
    return (
      <div className={containerClasses}>
        <Button
          variant="icon"
          size="icon"
          onClick={onSave}
          className="text-green-500 hover:text-green-700"
          title="Save changes"
        >
          <Check size={16} />
        </Button>
        <Button
          variant="icon"
          size="icon"
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
          title="Cancel editing"
        >
          <X size={16} />
        </Button>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      {onEdit && (
        <Button
          variant="icon"
          size="icon"
          onClick={onEdit}
          className="text-blue-500 hover:text-blue-700"
          title="Edit inline"
        >
          <Edit size={16} />
        </Button>
      )}
      {onModalEdit && (
        <Button
          variant="icon"
          size="icon"
          onClick={onModalEdit}
          className="text-purple-500 hover:text-purple-700"
          title="Edit in modal"
        >
          <FileEdit size={16} />
        </Button>
      )}
      {onDelete && (
        <Button
          variant="icon"
          size="icon"
          onClick={onDelete}
          className="text-red-500 hover:text-red-700"
          title="Delete row"
        >
          <Trash2 size={16} />
        </Button>
      )}
    </div>
  );
};

export default ActionButtons; 
import React from 'react';
import Badge from '../../ui/Badge/Badge';

const DisplayCell = ({ value, type }) => {
  if (type === 'boolean') {
    return (
      <Badge variant={value ? 'success' : 'danger'}>
        {value ? 'Yes' : 'No'}
      </Badge>
    );
  }

  return <span className="text-sm text-gray-900">{value || '-'}</span>;
};

export default DisplayCell; 
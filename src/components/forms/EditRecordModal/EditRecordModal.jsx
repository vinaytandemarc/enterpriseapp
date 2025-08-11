import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import Modal from '../../ui/Modal';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import Select from '../../ui/Select';

const EditRecordModal = ({ 
  isOpen, 
  onClose, 
  record, 
  onSave,
  statusOptions = []
}) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  // Initialize form data when modal opens or record changes
  useEffect(() => {
    if (record) {
      setFormData({
        recordType: record.recordType || '',
        processedBy: record.processedBy || '',
        status: record.status || '',
        createdDate: record.createdDate || '',
        sourceSystem: record.sourceSystem || '',
        dataQualityScore: record.dataQualityScore || '',
        comments: record.comments || '',
        // Add other editable fields
        firstName: record.firstName || '',
        lastName: record.lastName || '',
        email: record.email || '',
        department: record.department || ''
      });
    }
  }, [record]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSave(record.id, formData);
      onClose();
    } catch (error) {
      console.error('Failed to save record:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({});
    onClose();
  };

  const sourceSystemOptions = [
    { value: 'CRM', label: 'CRM System' },
    { value: 'ERP', label: 'ERP System' },
    { value: 'Legacy', label: 'Legacy System' },
    { value: 'API', label: 'API Import' },
    { value: 'Manual', label: 'Manual Entry' }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit Record - Row ${record?.rowNumber || ''}`}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information Section */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Basic Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <Input
                type="text"
                value={formData.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                placeholder="Enter first name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <Input
                type="text"
                value={formData.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                placeholder="Enter last name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <Input
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter email address"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <Input
                type="text"
                value={formData.department || ''}
                onChange={(e) => handleInputChange('department', e.target.value)}
                placeholder="Enter department"
              />
            </div>
          </div>
        </div>

        {/* Processing Information Section */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Processing Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Record Type
              </label>
              <Input
                type="text"
                value={formData.recordType || ''}
                onChange={(e) => handleInputChange('recordType', e.target.value)}
                placeholder="Enter record type"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Processed By
              </label>
              <Input
                type="text"
                value={formData.processedBy || ''}
                onChange={(e) => handleInputChange('processedBy', e.target.value)}
                placeholder="Enter processor name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <Select
                value={formData.status || ''}
                onChange={(e) => handleInputChange('status', e.target.value)}
                options={statusOptions}
                placeholder="Select status"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Created Date
              </label>
              <Input
                type="date"
                value={formData.createdDate || ''}
                onChange={(e) => handleInputChange('createdDate', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Data Quality Section */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Data Quality</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Source System
              </label>
              <Select
                value={formData.sourceSystem || ''}
                onChange={(e) => handleInputChange('sourceSystem', e.target.value)}
                options={sourceSystemOptions}
                placeholder="Select source system"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data Quality Score (%)
              </label>
              <Input
                type="number"
                min="0"
                max="100"
                value={formData.dataQualityScore || ''}
                onChange={(e) => handleInputChange('dataQualityScore', e.target.value)}
                placeholder="Enter score (0-100)"
              />
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Additional Information</h4>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Comments/Notes
            </label>
            <textarea
              rows={3}
              value={formData.comments || ''}
              onChange={(e) => handleInputChange('comments', e.target.value)}
              placeholder="Enter comments or notes..."
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={loading}
            className="flex items-center space-x-2"
          >
            <X className="h-4 w-4" />
            <span>Cancel</span>
          </Button>
          
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{loading ? 'Saving...' : 'Save Changes'}</span>
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditRecordModal; 
import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import Modal from '../../ui/Modal';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import Select from '../../ui/Select';
import { toInputDateValue, fromInputDateValue } from '../../../utils/dateUtils';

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
        // Status & Notes
        status: record.status || '',
        errorMessage: record.errorMessage || '',
        comments: record.comments || '',
        
        // Basic Information
        firstName1: record.firstName1 || '',
        lastName1: record.lastName1 || '',
        emailAddress: record.emailAddress || '',
        homePhone: record.homePhone || '',
        
        // Address
        addr1: record.addr1 || '',
        addr2: record.addr2 || '',
        city: record.city || '',
        state: record.state || '',
        postalCode: record.postalCode || '',
        
        // Booking & Travel
        action: record.action || '',
        bookingResNumber: record.bookingResNumber || '',
        appDate: record.appDate || '',
        departDate: record.departDate || '',
        returnDate: record.returnDate || '',
        
        // Financials
        tripCost: record.tripCost || '',
        grossPremium: record.grossPremium || '',
        netPremium: record.netPremium || '',
        product: record.product || '',
        
        // Initial deposit
        initDepositDate: record.initDepositDate || '',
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

  // No extra options needed for this modal beyond statusOptions

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit Record - Row ${record?.rowNumber || ''}`}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Status & Notes */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Status & Notes</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <Select
                value={formData.status || ''}
                onChange={(e) => handleInputChange('status', e.target.value)}
                options={statusOptions}
                placeholder="Select status"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Error Message</label>
              <Input
                type="text"
                value={formData.errorMessage || ''}
                onChange={(e) => handleInputChange('errorMessage', e.target.value)}
                placeholder="Enter error message"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Comments/Notes</label>
            <textarea
              rows={3}
              value={formData.comments || ''}
              onChange={(e) => handleInputChange('comments', e.target.value)}
              placeholder="Enter comments or notes..."
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
        </div>

        {/* Basic Information */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Basic Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <Input
                type="text"
                value={formData.firstName1 || ''}
                onChange={(e) => handleInputChange('firstName1', e.target.value)}
                placeholder="Enter first name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <Input
                type="text"
                value={formData.lastName1 || ''}
                onChange={(e) => handleInputChange('lastName1', e.target.value)}
                placeholder="Enter last name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-mail Address</label>
              <Input
                type="email"
                value={formData.emailAddress || ''}
                onChange={(e) => handleInputChange('emailAddress', e.target.value)}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Home Phone</label>
              <Input
                type="text"
                value={formData.homePhone || ''}
                onChange={(e) => handleInputChange('homePhone', e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Address</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Addr. 1</label>
              <Input
                type="text"
                value={formData.addr1 || ''}
                onChange={(e) => handleInputChange('addr1', e.target.value)}
                placeholder="Address line 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Addr. 2</label>
              <Input
                type="text"
                value={formData.addr2 || ''}
                onChange={(e) => handleInputChange('addr2', e.target.value)}
                placeholder="Address line 2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <Input
                type="text"
                value={formData.city || ''}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <Input
                type="text"
                value={formData.state || ''}
                onChange={(e) => handleInputChange('state', e.target.value)}
                placeholder="State"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
              <Input
                type="text"
                value={formData.postalCode || ''}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="Postal Code"
              />
            </div>
          </div>
        </div>

        {/* Booking & Travel */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Booking & Travel</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
              <Input
                type="text"
                value={formData.action || ''}
                onChange={(e) => handleInputChange('action', e.target.value)}
                placeholder="Action"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Booking Res #</label>
              <Input
                type="text"
                value={formData.bookingResNumber || ''}
                onChange={(e) => handleInputChange('bookingResNumber', e.target.value)}
                placeholder="RES-#####"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">App. Date</label>
              <Input
                type="date"
                value={toInputDateValue(formData.appDate) || ''}
                onChange={(e) => handleInputChange('appDate', fromInputDateValue(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Depart Date</label>
              <Input
                type="date"
                value={toInputDateValue(formData.departDate) || ''}
                onChange={(e) => handleInputChange('departDate', fromInputDateValue(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
              <Input
                type="date"
                value={toInputDateValue(formData.returnDate) || ''}
                onChange={(e) => handleInputChange('returnDate', fromInputDateValue(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Init. Deposit Date</label>
              <Input
                type="date"
                value={toInputDateValue(formData.initDepositDate) || ''}
                onChange={(e) => handleInputChange('initDepositDate', fromInputDateValue(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Financials */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-4">Financials</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Trip Cost</label>
              <Input
                type="text"
                value={formData.tripCost || ''}
                onChange={(e) => handleInputChange('tripCost', e.target.value)}
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gross Premium</label>
              <Input
                type="text"
                value={formData.grossPremium || ''}
                onChange={(e) => handleInputChange('grossPremium', e.target.value)}
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Net Premium</label>
              <Input
                type="text"
                value={formData.netPremium || ''}
                onChange={(e) => handleInputChange('netPremium', e.target.value)}
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
              <Input
                type="text"
                value={formData.product || ''}
                onChange={(e) => handleInputChange('product', e.target.value)}
                placeholder="Product Code"
              />
            </div>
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
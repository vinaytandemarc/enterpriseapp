// Batch Details service - handles individual batch record operations
class BatchDetailsService {
  // Get records for a specific batch
  async getBatchRecords(batchId) {
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock data for batch records
      const batchRecords = [
        {
          id: 1,
          rowNumber: 1,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:15',
          processedBy: 'John Smith',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          // Additional fields for editing
          firstName: 'Alice',
          lastName: 'Johnson',
          email: 'alice.johnson@company.com',
          department: 'Engineering',
          // New columns for demonstration
          createdDate: '2024-01-15',
          lastModified: '2024-01-20 10:30:15',
          sourceSystem: 'CRM',
          dataQualityScore: 95,
          comments: 'High quality data from CRM integration'
        },
        {
          id: 2,
          rowNumber: 2,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:16',
          processedBy: 'John Smith',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Bob',
          lastName: 'Williams',
          email: 'bob.williams@company.com',
          department: 'Marketing',
          // New columns for demonstration
          createdDate: '2024-01-16',
          lastModified: '2024-01-20 10:30:16',
          sourceSystem: 'ERP',
          dataQualityScore: 88,
          comments: 'Standard import from ERP system'
        },
        {
          id: 3,
          rowNumber: 3,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:17',
          processedBy: 'John Smith',
          status: 'Failed',
          errorMessage: 'Invalid email format',
          batchId: batchId,
          firstName: 'Charlie',
          lastName: 'Brown',
          email: 'invalid-email',
          department: 'Sales',
          // New columns for demonstration
          createdDate: '2024-01-17',
          lastModified: '2024-01-20 10:30:17',
          sourceSystem: 'Manual',
          dataQualityScore: 45,
          comments: 'Manual entry - needs email validation'
        },
        {
          id: 4,
          rowNumber: 4,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:18',
          processedBy: 'John Smith',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Diana',
          lastName: 'Davis',
          email: 'diana.davis@company.com',
          department: 'HR',
          // New columns for demonstration
          createdDate: '2024-01-18',
          lastModified: '2024-01-20 10:30:18',
          sourceSystem: 'API',
          dataQualityScore: 92,
          comments: 'API import with validation checks'
        },
        {
          id: 5,
          rowNumber: 5,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:19',
          processedBy: 'John Smith',
          status: 'Failed',
          errorMessage: 'Duplicate record found',
          batchId: batchId,
          firstName: 'Eve',
          lastName: 'Miller',
          email: 'eve.miller@company.com',
          department: 'Finance',
          // New columns for demonstration
          createdDate: '2024-01-19',
          lastModified: '2024-01-20 10:30:19',
          sourceSystem: 'Legacy',
          dataQualityScore: 67,
          comments: 'Legacy system migration - duplicate detected'
        },
        {
          id: 6,
          rowNumber: 6,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:20',
          processedBy: 'Sarah Wilson',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Frank',
          lastName: 'Garcia',
          email: 'frank.garcia@company.com',
          department: 'IT',
          createdDate: '2024-01-14',
          lastModified: '2024-01-20 10:30:20',
          sourceSystem: 'CRM',
          dataQualityScore: 89,
          comments: 'Migrated from old CRM system'
        },
        {
          id: 7,
          rowNumber: 7,
          recordType: 'Contractor',
          processedAt: '2024-01-20 10:30:21',
          processedBy: 'Sarah Wilson',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Grace',
          lastName: 'Martinez',
          email: 'grace.martinez@contractor.com',
          department: 'Operations',
          createdDate: '2024-01-13',
          lastModified: '2024-01-20 10:30:21',
          sourceSystem: 'API',
          dataQualityScore: 94,
          comments: 'External contractor - API integration'
        },
        {
          id: 8,
          rowNumber: 8,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:22',
          processedBy: 'Mike Johnson',
          status: 'Failed',
          errorMessage: 'Missing required field: department',
          batchId: batchId,
          firstName: 'Henry',
          lastName: 'Rodriguez',
          email: 'henry.rodriguez@company.com',
          department: '',
          createdDate: '2024-01-12',
          lastModified: '2024-01-20 10:30:22',
          sourceSystem: 'Manual',
          dataQualityScore: 38,
          comments: 'Incomplete manual entry - missing department'
        },
        {
          id: 9,
          rowNumber: 9,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:23',
          processedBy: 'Mike Johnson',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Isabella',
          lastName: 'Lopez',
          email: 'isabella.lopez@company.com',
          department: 'Design',
          createdDate: '2024-01-11',
          lastModified: '2024-01-20 10:30:23',
          sourceSystem: 'ERP',
          dataQualityScore: 91,
          comments: 'Clean ERP import with all required fields'
        },
        {
          id: 10,
          rowNumber: 10,
          recordType: 'Intern',
          processedAt: '2024-01-20 10:30:24',
          processedBy: 'Lisa Chen',
          status: 'Pending',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Jack',
          lastName: 'Wilson',
          email: 'jack.wilson@intern.company.com',
          department: 'Marketing',
          createdDate: '2024-01-10',
          lastModified: '2024-01-20 10:30:24',
          sourceSystem: 'Manual',
          dataQualityScore: 72,
          comments: 'Intern application - pending approval'
        },
        {
          id: 11,
          rowNumber: 11,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:25',
          processedBy: 'Lisa Chen',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Karen',
          lastName: 'Anderson',
          email: 'karen.anderson@company.com',
          department: 'Legal',
          createdDate: '2024-01-09',
          lastModified: '2024-01-20 10:30:25',
          sourceSystem: 'CRM',
          dataQualityScore: 96,
          comments: 'High-quality legal department record'
        },
        {
          id: 12,
          rowNumber: 12,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:26',
          processedBy: 'Tom Brown',
          status: 'Failed',
          errorMessage: 'Invalid phone number format',
          batchId: batchId,
          firstName: 'Liam',
          lastName: 'Thomas',
          email: 'liam.thomas@company.com',
          department: 'Customer Service',
          createdDate: '2024-01-08',
          lastModified: '2024-01-20 10:30:26',
          sourceSystem: 'Legacy',
          dataQualityScore: 54,
          comments: 'Legacy import - phone validation failed'
        },
        {
          id: 13,
          rowNumber: 13,
          recordType: 'Manager',
          processedAt: '2024-01-20 10:30:27',
          processedBy: 'Tom Brown',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Mia',
          lastName: 'Jackson',
          email: 'mia.jackson@company.com',
          department: 'Operations',
          createdDate: '2024-01-07',
          lastModified: '2024-01-20 10:30:27',
          sourceSystem: 'API',
          dataQualityScore: 98,
          comments: 'Manager record - API sync successful'
        },
        {
          id: 14,
          rowNumber: 14,
          recordType: 'Employee',
          processedAt: '2024-01-20 10:30:28',
          processedBy: 'Amy White',
          status: 'Success',
          errorMessage: null,
          batchId: batchId,
          firstName: 'Noah',
          lastName: 'White',
          email: 'noah.white@company.com',
          department: 'Research',
          createdDate: '2024-01-06',
          lastModified: '2024-01-20 10:30:28',
          sourceSystem: 'ERP',
          dataQualityScore: 87,
          comments: 'Research department - ERP integration'
        },
        {
          id: 15,
          rowNumber: 15,
          recordType: 'Contractor',
          processedAt: '2024-01-20 10:30:29',
          processedBy: 'Amy White',
          status: 'Failed',
          errorMessage: 'Contract validation failed - expired contract',
          batchId: batchId,
          firstName: 'Olivia',
          lastName: 'Harris',
          email: 'olivia.harris@contractor.com',
          department: 'Consulting',
          createdDate: '2024-01-05',
          lastModified: '2024-01-20 10:30:29',
          sourceSystem: 'Manual',
          dataQualityScore: 41,
          comments: 'Contractor with expired contract - manual review needed'
        }
      ]
      
      return { success: true, data: batchRecords }
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch batch records')
    }
  }

  // Update a single record
  async updateRecord(recordId, updateData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      console.log('Service updateRecord called with:', { recordId, updateData }) // Debug log
      
      // Return the updated data with the ID
      const updatedRecord = {
        id: recordId,
        ...updateData,
        lastModified: new Date().toLocaleString()
      }
      
      console.log('Service returning updated record:', updatedRecord) // Debug log
      
      return { 
        success: true, 
        data: updatedRecord
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to update record')
    }
  }

  // Update multiple records
  async updateMultipleRecords(records) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const updatedRecords = records.map(record => ({
        ...record,
        processedAt: new Date().toLocaleString(),
        processedBy: 'Current User'
      }))
      
      return { success: true, data: updatedRecords }
    } catch (error) {
      throw new Error(error.message || 'Failed to update records')
    }
  }

  // Delete single record
  async deleteRecord(recordId) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      return { success: true, message: 'Record deleted successfully' }
    } catch (error) {
      throw new Error(error.message || 'Failed to delete record')
    }
  }

  // Delete multiple records
  async deleteMultipleRecords(recordIds) {
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      return { 
        success: true, 
        message: `${recordIds.length} records deleted successfully` 
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to delete records')
    }
  }

  // Add new record to batch
  async addRecord(batchId, recordData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 600))
      
      const newRecord = {
        id: Date.now(), // Temporary ID
        rowNumber: recordData.rowNumber || 0,
        recordType: recordData.recordType || 'Employee',
        processedAt: new Date().toLocaleString(),
        processedBy: 'Current User',
        status: 'Pending',
        errorMessage: null,
        batchId: batchId,
        // Default values for new columns
        createdDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toLocaleString(),
        sourceSystem: 'Manual',
        dataQualityScore: 75,
        comments: 'Newly added record',
        ...recordData
      }
      
      return { success: true, data: newRecord }
    } catch (error) {
      throw new Error(error.message || 'Failed to add record')
    }
  }

  // Get batch summary
  async getBatchSummary(batchId) {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return {
        success: true,
        data: {
          batchId: batchId,
          totalRecords: 5,
          successCount: 3,
          failedCount: 2,
          pendingCount: 0,
          lastUpdated: new Date().toLocaleString()
        }
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch batch summary')
    }
  }
}

export default new BatchDetailsService() 
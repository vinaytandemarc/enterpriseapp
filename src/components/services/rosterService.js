// Roster service - handles batch operations data
class RosterService {
  // Simulate API call to get roster batches
  async getRosterBatches() {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Mock data for roster batches
      const rosterBatches = [
        {
          id: 'BATCH_001',
          batchId: 'BATCH_001',
          source: 'Employee Database',
          totalRecords: 1500,
          successCount: 1450,
          failureCount: 50,
          timeStamp: '2024-01-20 10:30:00',
          status: 'Completed',
          progress: 96.67
        },
        {
          id: 'BATCH_002',
          batchId: 'BATCH_002',
          source: 'HR System',
          totalRecords: 850,
          successCount: 800,
          failureCount: 50,
          timeStamp: '2024-01-20 09:15:00',
          status: 'Completed',
          progress: 94.12
        },
        {
          id: 'BATCH_003',
          batchId: 'BATCH_003',
          source: 'External API',
          totalRecords: 2000,
          successCount: 1200,
          failureCount: 0,
          timeStamp: '2024-01-20 08:45:00',
          status: 'In Progress',
          progress: 60.00
        },
        {
          id: 'BATCH_004',
          batchId: 'BATCH_004',
          source: 'CSV Import',
          totalRecords: 500,
          successCount: 0,
          failureCount: 0,
          timeStamp: '2024-01-20 11:00:00',
          status: 'Pending',
          progress: 0
        },
        {
          id: 'BATCH_005',
          batchId: 'BATCH_005',
          source: 'Manual Entry',
          totalRecords: 300,
          successCount: 250,
          failureCount: 45,
          timeStamp: '2024-01-19 16:20:00',
          status: 'Failed',
          progress: 98.33
        },
        {
          id: 'BATCH_006',
          batchId: 'BATCH_006',
          source: 'Bulk Upload',
          totalRecords: 1200,
          successCount: 1200,
          failureCount: 0,
          timeStamp: '2024-01-19 14:30:00',
          status: 'Completed',
          progress: 100
        }
      ]
      
      return { success: true, data: rosterBatches }
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch roster batches')
    }
  }

  // Create new roster batch
  async createRosterBatch(batchData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newBatch = {
        id: `BATCH_${String(Date.now()).slice(-3)}`,
        batchId: `BATCH_${String(Date.now()).slice(-3)}`,
        ...batchData,
        timeStamp: new Date().toLocaleString(),
        status: 'Pending',
        progress: 0,
        successCount: 0,
        failureCount: 0
      }
      
      return { success: true, data: newBatch }
    } catch (error) {
      throw new Error(error.message || 'Failed to create roster batch')
    }
  }

  // Update roster batch
  async updateRosterBatch(batchId, updateData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      return { success: true, data: { batchId, ...updateData } }
    } catch (error) {
      throw new Error(error.message || 'Failed to update roster batch')
    }
  }

  // Delete roster batch
  async deleteRosterBatch(batchId) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      return { success: true, message: 'Roster batch deleted successfully' }
    } catch (error) {
      throw new Error(error.message || 'Failed to delete roster batch')
    }
  }

  // Get batch statistics
  async getBatchStatistics() {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return {
        success: true,
        data: {
          totalBatches: 6,
          completedBatches: 3,
          inProgressBatches: 1,
          failedBatches: 1,
          pendingBatches: 1,
          totalRecords: 6350,
          successfulRecords: 4900,
          failedRecords: 145
        }
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch statistics')
    }
  }
}

export default new RosterService() 
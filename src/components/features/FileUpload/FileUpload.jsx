import { useState, useCallback } from 'react'
import { Upload, FileText, AlertCircle, CheckCircle, X } from 'lucide-react'
import Button from '../../ui/Button'
import { validateFile, uploadFileMock } from '../../services/fileUploadService'

const FileUpload = () => {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})

  // Handle drag events
  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  // Handle drop event
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }, [])

  // Handle file selection
  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList).map((file) => {
      const { valid, error } = validateFile(file)
      return {
        id: Date.now() + Math.random(),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: valid ? 'pending' : 'error',
        progress: 0,
        error: valid ? null : error,
      }
    })
    setFiles((prev) => [...prev, ...incoming])
  }

  // Simulate file upload
  const uploadFile = async (fileInfo) => {
    setUploadProgress((prev) => ({ ...prev, [fileInfo.id]: 0 }))
    setFiles((prev) => prev.map((f) => (f.id === fileInfo.id ? { ...f, status: 'uploading', error: null } : f)))

    try {
      const res = await uploadFileMock(fileInfo.file, (p) => {
        setUploadProgress((prev) => ({ ...prev, [fileInfo.id]: p }))
        setFiles((prev) => prev.map((f) => (f.id === fileInfo.id ? { ...f, progress: p } : f)))
      })

      if (res?.success) {
        setFiles((prev) => prev.map((f) => (f.id === fileInfo.id ? { ...f, status: 'success' } : f)))
      } else {
        throw new Error(res?.error || 'Upload failed')
      }
    } catch (e) {
      setFiles((prev) => prev.map((f) => (f.id === fileInfo.id ? { ...f, status: 'error', error: e.message } : f)))
    }
  }

  // Handle upload all files
  const handleUploadAll = async () => {
    setUploading(true)
    const pendingFiles = files.filter((f) => f.status === 'pending')
    
    // Upload files sequentially (or in parallel if needed)
    for (const file of pendingFiles) {
      await uploadFile(file)
    }
    
    setUploading(false)
  }

  // Remove file
  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
    setUploadProgress(prev => {
      const newProgress = { ...prev }
      delete newProgress[fileId]
      return newProgress
    })
  }

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case 'uploading':
        return <div className="h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      default:
        return <FileText className="h-5 w-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-medium text-blue-900 mb-2">File Upload Instructions</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Supported formats: CSV, Excel (.xlsx, .xls)</li>
          <li>• Maximum file size: 10MB</li>          
          <li>• Files will be processed and added to the batch records</li>
        </ul>
      </div>

      {/* Drop Zone */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Drop files here or click to browse
        </h3>
        <p className="text-gray-500 mb-4">
          Supports CSV and Excel files up to 10MB
        </p>
        
        <input
          type="file"
          multiple
          accept=".csv,.xlsx,.xls"
          onChange={(e) => handleFiles(e.target.files)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <Button variant="outline">
          Select Files
        </Button>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg">
          <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              Files ({files.length})
            </h3>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFiles([])}
                disabled={uploading}
              >
                Clear All
              </Button>
              <Button
                onClick={handleUploadAll}
                disabled={uploading || files.every(f => f.status !== 'pending')}
                size="sm"
              >
                {uploading ? 'Uploading...' : 'Upload All'}
              </Button>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {files.map((fileInfo) => (
              <div key={fileInfo.id} className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  {getStatusIcon(fileInfo.status)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {fileInfo.name}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{formatFileSize(fileInfo.size)}</span>
                      <span>•</span>
                      <span className="capitalize">{fileInfo.status}</span>
                      {fileInfo.status === 'uploading' && (
                        <>
                          <span>•</span>
                          <span>{fileInfo.progress}%</span>
                        </>
                      )}
                    </div>
                    {fileInfo.error && (
                      <p className="text-xs text-red-600 mt-1">{fileInfo.error}</p>
                    )}
                    {fileInfo.status === 'uploading' && (
                      <div className="mt-2 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${fileInfo.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => removeFile(fileInfo.id)}
                  disabled={fileInfo.status === 'uploading'}
                  className="ml-4 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Summary */}
      {files.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Summary</h4>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Total:</span>
              <span className="ml-1 font-medium">{files.length}</span>
            </div>
            <div>
              <span className="text-gray-500">Pending:</span>
              <span className="ml-1 font-medium text-yellow-600">
                {files.filter(f => f.status === 'pending').length}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Success:</span>
              <span className="ml-1 font-medium text-green-600">
                {files.filter(f => f.status === 'success').length}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Failed:</span>
              <span className="ml-1 font-medium text-red-600">
                {files.filter(f => f.status === 'error').length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FileUpload 
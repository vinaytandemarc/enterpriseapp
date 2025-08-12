import { useState, useCallback, useRef } from 'react'
import { Upload, FileText, AlertCircle, CheckCircle, X } from 'lucide-react'
import Button from '../../ui/Button'
import Modal from '../../ui/Modal'
import { validateFile, uploadFileMock } from '../../services/fileUploadService'

const FileUpload = () => {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [lastUploadedFile, setLastUploadedFile] = useState(null)
  const fileInputRef = useRef(null)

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
    const file = fileList && fileList[0]
    if (!file) return
    const { valid, error } = validateFile(file)
    const incoming = {
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: valid ? 'pending' : 'error',
      progress: 0,
      error: valid ? null : error,
    }
    // Only one file at a time: replace any existing selection
    setFiles([incoming])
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
        // Capture uploaded file info for modal display
        setLastUploadedFile({ name: fileInfo.name, size: fileInfo.size })
        setShowSuccessModal(true)
        // Clear current selection automatically
        setFiles([])
        setUploadProgress({})
        if (fileInputRef.current) fileInputRef.current.value = null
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
          Drop file here or click to browse
        </h3>
        <p className="text-gray-500 mb-4">
          Only one file. Supports CSV and Excel up to 25MB
        </p>
        
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => handleFiles(e.target.files)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          ref={fileInputRef}
        />
        
        <Button variant="outline">
          Select File
        </Button>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg">
          <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              Selected File
            </h3>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFiles([])}
                disabled={uploading}
              >
                Clear
              </Button>
              <Button
                onClick={handleUploadAll}
                disabled={uploading || files.length === 0 || files[0].status !== 'pending'}
                size="sm"
              >
                {uploading ? 'Uploading...' : 'Upload'}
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

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Upload Successful"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <p className="text-sm text-gray-900">Your file has been uploaded successfully.</p>
              {lastUploadedFile && (
                <p className="text-xs text-gray-500 mt-1">{lastUploadedFile.name} — {formatFileSize(lastUploadedFile.size)}</p>
              )}
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => { setShowSuccessModal(false); setLastUploadedFile(null) }}>OK</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default FileUpload 
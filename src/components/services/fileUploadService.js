// File upload service with validation and mock S3 upload.
// Replace the mock upload implementation with a real backend integration
// (e.g., get presigned URL then PUT to S3) when ready.

const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_MIME = new Set([
  'text/csv',
  'application/vnd.ms-excel', // .xls
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'text/plain', // .txt
  'application/pdf', // .pdf
])
const ALLOWED_EXT = new Set(['csv', 'xls', 'xlsx', 'txt', 'pdf'])

export function validateFile(file) {
  if (!file) return { valid: false, error: 'Invalid file' }

  if (file.size > MAX_SIZE_BYTES) {
    return { valid: false, error: 'File exceeds 10MB size limit' }
  }

  // Some browsers may not set mime type reliably; fallback to extension check
  const mimeOk = file.type ? ALLOWED_MIME.has(file.type) : true
  const ext = String(file.name).split('.').pop().toLowerCase()
  const extOk = ALLOWED_EXT.has(ext)

  if (!(mimeOk && extOk)) {
    return { valid: false, error: 'Unsupported file type (allowed: csv, xls, xlsx, txt, pdf)' }
  }

  return { valid: true }
}

// Mock S3 upload implementation
// onProgress: (0..100) => void
export async function uploadFileMock(file, onProgress) {
  // Simulate upload chunks
  for (let p = 0; p <= 100; p += 10) {
    await new Promise((r) => setTimeout(r, 120))
    if (typeof onProgress === 'function') onProgress(p)
  }

  // Simulate processing success always (or randomize if desired)
  return { success: true, url: `https://mock-s3.example/${encodeURIComponent(file.name)}` }
}

// Real integration placeholder (when backend is ready)
// export async function uploadFile(file, onProgress) {
//   // 1) GET presigned URL from backend
//   // const { data } = await axios.post(`${BASE_URL}/uploads/presign`, { name: file.name, type: file.type, size: file.size })
//   // 2) PUT file to S3 using the presigned URL
//   // await axios.put(data.url, file, { headers: { 'Content-Type': file.type }, onUploadProgress: (e) => onProgress(Math.round((e.loaded * 100) / e.total)) })
//   // 3) Notify backend if needed
//   // return { success: true, url: data.fileUrl }
// }



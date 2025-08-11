import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button/Button'
import DataTable from '../table/DataTable'
import EditableCell from '../forms/EditableCell/EditableCell'
import ActionButtons from '../forms/ActionButtons/ActionButtons'
import Checkbox from '../ui/Checkbox/Checkbox'
import { ArrowLeft, Plus, Save, Trash2 } from 'lucide-react'

const DATA_TYPE_OPTIONS = [
  { value: 'string', label: 'String' },
  { value: 'number', label: 'Number' },
  { value: 'integer', label: 'Integer' },
  { value: 'float', label: 'Float' },
  { value: 'boolean', label: 'Boolean' },
  { value: 'date', label: 'Date' },
  { value: 'email', label: 'Email' },
]

const generateId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`)

const createEmptyRow = () => ({
  id: generateId(),
  source: '',
  defined: '',
  required: false,
  dataType: '',
})

const ConfigureTemplatePage = () => {
  const navigate = useNavigate()
  const goBack = () => navigate(-1)

  // Table data and selection state
  const [rows, setRows] = useState([
    { id: generateId(), source: 'sourceField1', defined: 'First Name', required: true, dataType: 'string' },
    { id: generateId(), source: 'sourceField2', defined: 'Email', required: true, dataType: 'email' },
  ])
  const [selectedRowIds, setSelectedRowIds] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  // Inline editing state
  const [editingRowId, setEditingRowId] = useState(null)
  const [editingDraft, setEditingDraft] = useState({})

  const isEditing = (rowId) => editingRowId === rowId

  const handleAddRow = () => {
    const newRow = createEmptyRow()
    setRows(prev => [newRow, ...prev])
    setEditingRowId(newRow.id)
    setEditingDraft({ ...newRow })
  }

  const handleStartEdit = (row) => {
    setEditingRowId(row.id)
    setEditingDraft({ ...row })
  }

  const handleCancelEdit = () => {
    setEditingRowId(null)
    setEditingDraft({})
  }

  const handleSaveEdit = () => {
    if (!editingRowId) return
    setRows(prev => prev.map(r => (r.id === editingRowId ? { ...r, ...editingDraft } : r)))
    setEditingRowId(null)
    setEditingDraft({})
  }

  const handleDelete = (row) => {
    setRows(prev => prev.filter(r => r.id !== row.id))
    setSelectedRowIds(prev => {
      const next = { ...prev }
      delete next[row.id]
      return next
    })
    if (editingRowId === row.id) {
      handleCancelEdit()
    }
  }

  const handleDraftUpdate = (columnId, value) => {
    setEditingDraft(prev => ({ ...prev, [columnId]: value }))
  }

  const toggleRowSelected = (rowId, checked) => {
    setSelectedRowIds(prev => ({ ...prev, [rowId]: checked }))
  }

  const areAllSelected = rows.length > 0 && rows.every(r => selectedRowIds[r.id])
  const toggleSelectAll = (checked) => {
    if (rows.length === 0) return
    const next = {}
    rows.forEach(r => {
      next[r.id] = checked
    })
    setSelectedRowIds(next)
  }

  const handleDeleteSelected = () => {
    const idsToDelete = Object.keys(selectedRowIds).filter(id => selectedRowIds[id])
    if (idsToDelete.length === 0) return
    setRows(prev => prev.filter(r => !idsToDelete.includes(r.id)))
    setSelectedRowIds({})
    if (idsToDelete.includes(editingRowId)) {
      handleCancelEdit()
    }
  }

  const buildPayload = (rowsArg = rows) => {
    const mappings = rowsArg.map(({ id, source, defined, required, dataType }) => ({
      source,
      defined,
      required: !!required,
      dataType: dataType || 'string',
    }))
    return {
      templateConfig: {
        fields: mappings,
      },
    }
  }

  const mockSaveTemplate = async (payload) => {
    // Simulate API latency
    await new Promise(resolve => setTimeout(resolve, 600))
    // Log payload for inspection in multiple formats
    // eslint-disable-next-line no-console
    console.group('Saving template configuration payload')
    // Expandable object view
    // eslint-disable-next-line no-console
    console.dir(payload)
    // Table of fields for quick scan
    // eslint-disable-next-line no-console
    console.table(payload?.templateConfig?.fields || [])
    // Stable JSON snapshot
    // eslint-disable-next-line no-console
    console.log('JSON:', JSON.stringify(payload, null, 2))
    // Expose on window for manual inspection
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line no-underscore-dangle
      window.__lastTemplatePayload = payload
    }
    // eslint-disable-next-line no-console
    console.groupEnd()
    return { ok: true }
  }

  const validateRows = (rowsArg = rows) => {
    if (rowsArg.length === 0) return false
    return rowsArg.every(r => r.source && r.defined && (r.dataType && r.dataType.length > 0))
  }

  const handleSave = async () => {
    // Merge any in-progress edits so the payload includes them
    const effectiveRows = editingRowId
      ? rows.map(r => (r.id === editingRowId ? { ...r, ...editingDraft } : r))
      : rows

    if (!validateRows(effectiveRows)) {
      window.alert('Please complete all rows: Source, Defined, and Data Type are required.')
      return
    }
    try {
      setIsSaving(true)
      // Commit edits to state for consistency
      if (editingRowId) {
        setRows(effectiveRows)
        setEditingRowId(null)
        setEditingDraft({})
      }
      const payload = buildPayload(effectiveRows)
      const res = await mockSaveTemplate(payload)
      if (res && res.ok) {
        window.alert('Template configuration saved (mock). Check console for payload.')
      } else {
        window.alert('Failed to save template configuration.')
      }
    } catch (e) {
      window.alert('An unexpected error occurred while saving.')
    } finally {
      setIsSaving(false)
    }
  }

  const columns = useMemo(() => [
    {
      id: 'select',
      header: () => (
        <Checkbox
          checked={areAllSelected}
          onChange={(e) => toggleSelectAll(e.target.checked)}
          size="sm"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={!!selectedRowIds[row.original.id]}
          onChange={(e) => toggleRowSelected(row.original.id, e.target.checked)}
          size="sm"
        />
      ),
    },
    {
      id: 'source',
      header: 'Source',
      cell: ({ row }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.source}
            type="text"
            columnId="source"
            onUpdate={handleDraftUpdate}
          />
        ) : (
          <span className="min-w-[150px] inline-block">{row.original.source || '-'}</span>
        )
      ),
    },
    {
      id: 'defined',
      header: 'Defined',
      cell: ({ row }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.defined}
            type="text"
            columnId="defined"
            onUpdate={handleDraftUpdate}
          />
        ) : (
          <span className="min-w-[150px] inline-block">{row.original.defined || '-'}</span>
        )
      ),
    },
    {
      id: 'required',
      header: 'Required',
      cell: ({ row }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={!!editingDraft.required}
            type="boolean"
            columnId="required"
            onUpdate={handleDraftUpdate}
          />
        ) : (
          <Checkbox checked={!!row.original.required} disabled size="sm" />
        )
      ),
    },
    {
      id: 'dataType',
      header: 'Data Type',
      cell: ({ row }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.dataType}
            type="select"
            columnId="dataType"
            onUpdate={handleDraftUpdate}
            options={DATA_TYPE_OPTIONS}
          />
        ) : (
          <span className="min-w-[150px] inline-block">{row.original.dataType || '-'}</span>
        )
      ),
    },
  ], [areAllSelected, selectedRowIds, editingRowId])

  const renderTopActions = (
    <div className="flex items-center gap-2">
      <Button variant="primary" onClick={handleAddRow} className="flex items-center gap-2">
        <Plus className="w-4 h-4" />
        Add Row
      </Button>
      <Button 
        variant="danger" 
        onClick={handleDeleteSelected} 
        className="flex items-center gap-2"
        disabled={Object.values(selectedRowIds).every(v => !v)}
      >
        <Trash2 className="w-4 h-4" />
        Delete Selected
      </Button>
      <Button 
        variant="success" 
        onClick={handleSave} 
        className="flex items-center gap-2"
        disabled={isSaving || rows.length === 0}
      >
        <Save className="w-4 h-4" />
        {isSaving ? 'Saving…' : 'Save'}
      </Button>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={goBack} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Configure Template</h1>
        </div>
      </div>

      <DataTable
        title="Template Columns"
        data={rows}
        columns={columns}
        enableSearch={true}
        enablePagination={true}
        enableActions={true}
        enableStickyColumns={true}
        customActions={renderTopActions}
        actionColumnTitle="Actions"
        showEmptyState={false}
        actionButtons={(row) => {
          const rowItem = row.original
          const editing = isEditing(rowItem.id)
          return (
            <ActionButtons
              isEditing={editing}
              onEdit={!editing ? () => handleStartEdit(rowItem) : undefined}
              onDelete={() => handleDelete(rowItem)}
              onSave={editing ? handleSaveEdit : undefined}
              onCancel={editing ? handleCancelEdit : undefined}
            />
          )
        }}
      />
    </div>
  )
}

export default ConfigureTemplatePage



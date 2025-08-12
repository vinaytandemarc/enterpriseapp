import { useMemo, useState } from 'react'
import Button from '../ui/Button'
import Checkbox from '../ui/Checkbox'
import DataTable from '../table/DataTable'
import ActionButtons from '../forms/ActionButtons/ActionButtons'
import { Cog } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import EditTemplateModal from '../forms/EditTemplateModal'
import { useAuth } from '../hooks/useAuth'
import { permissions } from '../../utils/permissions'

const TemplatesPage = () => {
  const navigate = useNavigate()
  const { userRoles } = useAuth()
  const [templates, setTemplates] = useState([
    { id: 1, templateName: 'Project Review Template', createdBy: 'Rupa I', createdAt: '2024-01-20' },
    { id: 2, templateName: 'Employee Onboarding', createdBy: 'Alex M', createdAt: '2024-01-18' },
    { id: 3, templateName: 'Performance Evaluation', createdBy: 'Priya S', createdAt: '2024-01-15' },
    { id: 4, templateName: 'Weekly Report', createdBy: 'John D', createdAt: '2024-01-12' },
  ])

  const [selected, setSelected] = useState([])
  const [isSelectAll, setIsSelectAll] = useState(false)

  const handleSelectAll = () => {
    if (isSelectAll) {
      setSelected([])
      setIsSelectAll(false)
    } else {
      setSelected(templates.map((t) => t.id))
      setIsSelectAll(true)
    }
  }

  const handleToggleRow = (id) => {
    setSelected((prev) => {
      const exists = prev.includes(id)
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id]
      setIsSelectAll(next.length === templates.length && templates.length > 0)
      return next
    })
  }

  const handleDeleteSelected = () => {
    if (!permissions.canDeleteTemplate(userRoles)) return
    if (selected.length === 0) return
    if (!window.confirm(`Delete ${selected.length} selected template(s)?`)) return
    setTemplates((prev) => prev.filter((t) => !selected.includes(t.id)))
    setSelected([])
    setIsSelectAll(false)
  }

  const handleDeleteOne = (row) => {
    if (!permissions.canDeleteTemplate(userRoles)) return
    if (!window.confirm(`Delete template "${row.original.templateName}"?`)) return
    setTemplates((prev) => prev.filter((t) => t.id !== row.original.id))
    setSelected((prev) => prev.filter((id) => id !== row.original.id))
    setIsSelectAll(false)
  }

  const handleEditOne = (row) => {
    if (!permissions.canEditTemplate(userRoles)) return
    setEditingTemplate(row.original)
    setIsModalOpen(true)
  }

  const handleConfigure = (row) => {
    navigate('/templates/configure')
  }

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState(null)

  const handleCreate = () => {
    if (!permissions.canCreateTemplate(userRoles)) return
    setEditingTemplate(null)
    setIsModalOpen(true)
  }

  const handleSaveTemplate = async (form) => {
    if (editingTemplate) {
      // update existing
      setTemplates((prev) => prev.map((t) => (t.id === editingTemplate.id ? { ...t, ...form } : t)))
    } else {
      // create new
      const newItem = { id: Date.now(), ...form }
      setTemplates((prev) => [newItem, ...prev])
    }
  }

  const columns = useMemo(() => [
    {
      id: 'select',
      header: () => (
        <Checkbox checked={isSelectAll} onChange={handleSelectAll} />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={selected.includes(row.original.id)}
          onChange={() => handleToggleRow(row.original.id)}
        />
      ),
    },
    {
      id: 'templateName',
      header: 'Template Name',
      accessorKey: 'templateName',
      cell: (info) => (
        <span className="text-sm text-gray-900">{info.getValue()}</span>
      ),
    },
    {
      id: 'createdBy',
      header: 'Created By',
      accessorKey: 'createdBy',
      cell: (info) => (
        <span className="text-sm text-gray-700">{info.getValue()}</span>
      ),
    },
    {
      id: 'createdAt',
      header: 'Date',
      accessorKey: 'createdAt',
      cell: (info) => (
        <span className="text-xs text-gray-500">{info.getValue()}</span>
      ),
    },
  ], [isSelectAll, selected])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Templates</h1>
          <p className="mt-2 text-gray-600">Manage and organize your document templates</p>
        </div>
        <Button onClick={handleCreate} disabled={!permissions.canCreateTemplate(userRoles)}>
          Create New Template
        </Button>
      </div>
      {/* Table */}
      <DataTable
        data={templates}
        columns={columns}
        title=""
        searchPlaceholder="Search templates..."
        initialPageSize={10}
        enableSearch={true}
        enablePagination={true}
        enableActions={true}
        actionColumnTitle="Actions"
        maxWidth="max-w-full"
        className="bg-white rounded-lg shadow"
        customActions={
          <Button
            variant="danger"
            onClick={handleDeleteSelected}
            disabled={selected.length === 0 || !permissions.canDeleteTemplate(userRoles)}
          >
            Delete Selected ({selected.length})
          </Button>
        }
        actionButtons={(row) => (
          <div className="flex items-center gap-2">
            <ActionButtons
              onEdit={permissions.canEditTemplate(userRoles) ? () => handleEditOne(row) : undefined}
              onDelete={permissions.canDeleteTemplate(userRoles) ? () => handleDeleteOne(row) : undefined}
            />
            {/* Settings / Configure icon */}
            <button
              type="button"
              title="Configure template"
              className="text-gray-500 hover:text-gray-700 p-1"
              onClick={() => handleConfigure(row)}
            >
              <Cog className="w-4 h-4" />
            </button>
          </div>
        )}
      />

      {/* Create/Edit Modal */}
      <EditTemplateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        template={editingTemplate}
        onSave={handleSaveTemplate}
      />
    </div>
  )
}

export default TemplatesPage 
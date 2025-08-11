import React, { useEffect, useState } from 'react'
import Modal from '../../ui/Modal'
import Button from '../../ui/Button'
import Input from '../../ui/Input'

const EditTemplateModal = ({ isOpen, onClose, template, onSave }) => {
  const [form, setForm] = useState({ templateName: '', createdBy: '', createdAt: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (template) {
      setForm({
        templateName: template.templateName || '',
        createdBy: template.createdBy || '',
        createdAt: template.createdAt || new Date().toISOString().slice(0, 10),
      })
    } else {
      setForm({ templateName: '', createdBy: '', createdAt: new Date().toISOString().slice(0, 10) })
    }
  }, [template])

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await onSave(form)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={template ? 'Edit Template' : 'Create Template'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Template Name</label>
          <Input className="w-full" value={form.templateName} onChange={(e) => handleChange('templateName', e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Created By</label>
          <Input className="w-full" value={form.createdBy} onChange={(e) => handleChange('createdBy', e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <Input className="w-full" type="date" value={form.createdAt} onChange={(e) => handleChange('createdAt', e.target.value)} required />
        </div>

        <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default EditTemplateModal



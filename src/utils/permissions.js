export const ROLES = {
  VIEWER: 'Viewer',
  EDITOR: 'Editor',
}

const normalize = (roleOrRoles) => {
  if (Array.isArray(roleOrRoles)) return roleOrRoles
  if (typeof roleOrRoles === 'string' && roleOrRoles) return [roleOrRoles]
  if (roleOrRoles && Array.isArray(roleOrRoles.roles)) return roleOrRoles.roles
  if (roleOrRoles && roleOrRoles.role) return [roleOrRoles.role]
  return []
}

const isEditor = (roleOrRoles) => normalize(roleOrRoles).includes(ROLES.EDITOR)

export const permissions = {
  canEditEverywhere: (roleOrRoles) => isEditor(roleOrRoles),

  // Templates page
  canCreateTemplate: (roleOrRoles) => isEditor(roleOrRoles),
  canEditTemplate: (roleOrRoles) => isEditor(roleOrRoles),
  canDeleteTemplate: (roleOrRoles) => isEditor(roleOrRoles),

  // Configure screen mapping
  canEditConfigureMapping: (roleOrRoles) => isEditor(roleOrRoles),
  canDeleteConfigureMapping: (roleOrRoles) => isEditor(roleOrRoles),

  // ViewBatch details actions
  canEditBatchRecords: (roleOrRoles) => isEditor(roleOrRoles),
  canDeleteBatchRecords: (roleOrRoles) => isEditor(roleOrRoles),
}



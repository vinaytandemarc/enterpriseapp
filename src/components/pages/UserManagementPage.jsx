import React, { useState } from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import DataTable from '../table/DataTable';

// Sample user data
const userData = [
  {
    id: 1,
    fullName: 'John Doe',
    username: 'johndoe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'Active',
    department: 'IT',
    lastLogin: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    username: 'janesmith',
    email: 'jane.smith@example.com',
    role: 'Manager',
    status: 'Active',
    department: 'HR',
    lastLogin: '2024-01-14T15:45:00Z'
  },
  {
    id: 3,
    fullName: 'Bob Johnson',
    username: 'bobjohnson',
    email: 'bob.johnson@example.com',
    role: 'User',
    status: 'Inactive',
    department: 'Sales',
    lastLogin: '2024-01-10T09:15:00Z'
  },
  {
    id: 4,
    fullName: 'Alice Brown',
    username: 'alicebrown',
    email: 'alice.brown@example.com',
    role: 'Manager',
    status: 'Active',
    department: 'Marketing',
    lastLogin: '2024-01-15T14:20:00Z'
  },
  {
    id: 5,
    fullName: 'Charlie Wilson',
    username: 'charliewilson',
    email: 'charlie.wilson@example.com',
    role: 'User',
    status: 'Active',
    department: 'Engineering',
    lastLogin: '2024-01-15T11:00:00Z'
  }
];

const UserManagementPage = () => {
  const [data, setData] = useState(userData);

  const userColumns = [
    {
      id: 'fullName',
      header: 'Full Name',
      cell: (info) => (
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3">
            {info.getValue().charAt(0)}
          </div>
          <div>
            <div className="font-medium text-gray-900">{info.getValue()}</div>
            <div className="text-sm text-gray-500">
              @{info.row.original.username}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'email',
      header: 'Email',
      cell: (info) => (
        <a
          href={`mailto:${info.getValue()}`}
          className="text-blue-600 hover:text-blue-800"
        >
          {info.getValue()}
        </a>
      ),
    },
    {
      id: 'role',
      header: 'Role',
      cell: (info) => {
        const role = info.getValue();
        const roleColors = {
          Admin: 'bg-red-100 text-red-800',
          Manager: 'bg-yellow-100 text-yellow-800',
          User: 'bg-green-100 text-green-800',
        };
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              roleColors[role] || 'bg-gray-100 text-gray-800'
            }`}
          >
            {role}
          </span>
        );
      },
    },
    {
      id: 'status',
      header: 'Status',
      cell: (info) => {
        const status = info.getValue();
        const isActive = status === 'Active';
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {status}
          </span>
        );
      },
    },
    {
      id: 'department',
      header: 'Department',
    },
    {
      id: 'lastLogin',
      header: 'Last Login',
      cell: (info) => (
        <span className="text-gray-500">
          {new Date(info.getValue()).toLocaleDateString()}
        </span>
      ),
    },
    // Action column - NOT sticky for this page
    {
      id: 'actions',
      header: 'Actions',
      cell: () => (
        <div className="flex gap-2">
          <button
            className="text-blue-500 hover:text-blue-700 p-1"
            title="View details"
            onClick={() => console.log('View clicked')}
          >
            <Eye size={16} />
          </button>
          <button
            className="text-green-500 hover:text-green-700 p-1"
            title="Edit user"
            onClick={() => console.log('Edit clicked')}
          >
            <Edit size={16} />
          </button>
          <button
            className="text-red-500 hover:text-red-700 p-1"
            title="Delete user"
            onClick={() => console.log('Delete clicked')}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
      size: 120,
      minSize: 120,
      maxSize: 120,
    },
  ];

  return (
    <div className="p-6">
      <DataTable
        data={data}
        columns={userColumns}
        title="👥 User Management"
        searchPlaceholder="Search users by name, email, role, or department..."
        initialPageSize={10}
        enableSearch={true}
        enablePagination={true}
        showTableInfo={true}
        enableStickyColumns={false} // IMPORTANT: No sticky columns for this page
        className="bg-gray-50"
        maxWidth="max-w-6xl"
      />
    </div>
  );
};

export default UserManagementPage; 
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Shield, 
  History, 
  Lock, 
  Search, 
  Plus, 
  Edit2, 
  Unlock, 
  AlertOctagon, 
  CheckCircle,
  Copy,
  Save,
  X,
  Filter,
  Ban
} from 'lucide-react';
import { db } from '../services/mockDatabase';
import { SystemUser, Role, AuditLog } from '../types';

type ManagementTab = 'USERS' | 'ROLES' | 'HISTORY' | 'SECURITY';

interface SystemManagementProps {
  permissions: { [key: string]: boolean };
}

// --- SUB-COMPONENTS ---

const UsersTab: React.FC<{ users: SystemUser[]; roles: Role[]; refreshData: () => void }> = ({ users, roles, refreshData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    roleId: '',
    status: 'Active' as 'Active' | 'Locked' | 'Disabled'
  });

  const [formErrors, setFormErrors] = useState({
    username: '',
    email: '',
    roleId: ''
  });

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleName = (id: string) => roles.find(r => r.id === id)?.name || 'Unknown';

  const validateForm = () => {
    let isValid = true;
    const errors = { username: '', email: '', roleId: '' };

    // Check required
    if (!formData.roleId) {
      errors.roleId = 'Role is required';
      isValid = false;
    }

    // Check duplicates
    const duplicateUsername = users.find(u => 
      u.username.toLowerCase() === formData.username.toLowerCase() && 
      u.id !== editingUser?.id
    );
    if (duplicateUsername) {
      errors.username = 'Username is already taken';
      isValid = false;
    }

    const duplicateEmail = users.find(u => 
      u.email.toLowerCase() === formData.email.toLowerCase() && 
      u.id !== editingUser?.id
    );
    if (duplicateEmail) {
      errors.email = 'Email is already registered';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingUser) {
      db.updateUser({ ...editingUser, ...formData });
    } else {
      db.addUser(formData);
    }
    closeModal();
    refreshData();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ fullName: '', username: '', email: '', roleId: '', status: 'Active' });
    setFormErrors({ username: '', email: '', roleId: '' });
  };

  const openEdit = (user: SystemUser) => {
    setEditingUser(user);
    setFormData({
      fullName: user.fullName,
      username: user.username,
      email: user.email,
      roleId: user.roleId,
      status: user.status
    });
    setShowModal(true);
  };

  const toggleLock = (user: SystemUser) => {
    db.toggleUserLock(user.id);
    refreshData();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search users..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
        <button 
          onClick={() => { setEditingUser(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Register New User</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">User Info</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Role Preset</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Last Login</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsers.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold">
                        {user.fullName.charAt(0)}
                     </div>
                     <div>
                        <div className="font-medium text-slate-900">{user.fullName}</div>
                        <div className="text-xs text-slate-500">{user.email}</div>
                     </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200 text-xs font-medium">
                    {getRoleName(user.roleId)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    user.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    user.status === 'Locked' ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                    'bg-slate-100 text-slate-600 border-slate-200'
                  }`}>
                    {user.status === 'Active' && <CheckCircle size={10} className="mr-1" />}
                    {user.status === 'Locked' && <Lock size={10} className="mr-1" />}
                    {user.status === 'Disabled' && <Ban size={10} className="mr-1" />}
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {user.lastLogin ? (
                    <span className="font-mono text-xs">{user.lastLogin}</span>
                  ) : (
                    <span className="text-slate-400 italic text-xs">Never</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => openEdit(user)} className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit User">
                    <Edit2 size={16} />
                  </button>
                  {user.status !== 'Disabled' ? (
                     <button onClick={() => toggleLock(user)} className={`p-2 rounded-lg transition-colors ${user.status === 'Locked' ? 'text-amber-600 hover:bg-amber-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`} title={user.status === 'Locked' ? 'Unlock User' : 'Lock User'}>
                        {user.status === 'Locked' ? <Unlock size={16} /> : <Lock size={16} />}
                     </button>
                  ) : (
                    <button className="p-2 text-slate-300 cursor-not-allowed" disabled title="User is disabled">
                        <Lock size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center">
                    <Users size={32} className="mb-2 opacity-20" />
                    <p>No users found matching your search.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800">{editingUser ? 'Edit User' : 'Register New User'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input required type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all focus:border-transparent" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                  <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all ${formErrors.username ? 'border-red-500' : ''}`} placeholder="jdoe" />
                  {formErrors.username && <p className="text-xs text-red-500 mt-1">{formErrors.username}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all ${formErrors.email ? 'border-red-500' : ''}`} placeholder="john@example.com" />
                  {formErrors.email && <p className="text-xs text-red-500 mt-1">{formErrors.email}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role Preset</label>
                <select required value={formData.roleId} onChange={e => setFormData({...formData, roleId: e.target.value})} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white ${formErrors.roleId ? 'border-red-500' : ''}`}>
                  <option value="">Select a Role...</option>
                  {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                {formErrors.roleId && <p className="text-xs text-red-500 mt-1">{formErrors.roleId}</p>}
                <p className="text-xs text-slate-500 mt-1">User will inherit all permissions from this role.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Account Status</label>
                <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                  <option value="Active">Active - User can login</option>
                  <option value="Locked">Locked - Temporarily blocked</option>
                  <option value="Disabled">Disabled - Access revoked</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                <button type="button" onClick={closeModal} className="px-4 py-2 text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-sm transition-colors">
                  {editingUser ? 'Update User' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const RolesTab: React.FC<{ roles: Role[]; refreshData: () => void }> = ({ roles, refreshData }) => {
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(roles[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [localPermissions, setLocalPermissions] = useState<any[]>([]);

  useEffect(() => {
    if (roles.length > 0 && !selectedRole) {
      setSelectedRole(roles[0]);
    }
  }, [roles]);

  useEffect(() => {
    if (selectedRole) {
      setLocalPermissions(JSON.parse(JSON.stringify(selectedRole.permissions)));
    }
  }, [selectedRole]);

  if (roles.length === 0 || !selectedRole) {
    return <div className="p-8 text-center text-slate-500">Loading roles...</div>;
  }

  const handlePermissionChange = (pageId: string, field: 'access' | string, value: boolean) => {
    const updated = localPermissions.map((p: any) => {
      if (p.pageId === pageId) {
        if (field === 'access') {
          return { ...p, access: value };
        } else {
          return { ...p, tabs: { ...p.tabs, [field]: value } };
        }
      }
      return p;
    });
    setLocalPermissions(updated);
  };

  const savePermissions = () => {
    if (!selectedRole) return;
    const updatedRole = { ...selectedRole, permissions: localPermissions };
    db.updateRole(updatedRole);
    // Don't need to setSelectedRole here as refreshData will trigger prop update
    refreshData();
    setIsEditing(false);
  };

  const cloneRole = () => {
    if (!selectedRole) return;
    const newRole = {
      name: `${selectedRole.name} (Copy)`,
      description: selectedRole.description,
      isSystem: false,
      permissions: selectedRole.permissions
    };
    db.addRole(newRole);
    refreshData();
  };

  const handleCloneSpecificRole = (e: React.MouseEvent, roleToClone: Role) => {
    e.stopPropagation();
    const newRole = {
      name: `${roleToClone.name} (Copy)`,
      description: roleToClone.description,
      isSystem: false,
      permissions: roleToClone.permissions
    };
    db.addRole(newRole);
    refreshData();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[600px]">
      {/* Roles List */}
      <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-slate-800">Role Presets</h3>
          <button onClick={() => alert('Feature coming: Add Role')} className="text-primary-600 hover:bg-primary-50 p-1.5 rounded"><Plus size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {roles.map(role => (
            <div
              key={role.id}
              onClick={() => { setSelectedRole(role); setIsEditing(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-colors cursor-pointer group ${selectedRole?.id === role.id ? 'bg-primary-50 border border-primary-200 shadow-sm' : 'hover:bg-slate-50 border border-transparent'}`}
            >
              <div className="flex-1 min-w-0 mr-2">
                <div className={`font-medium ${selectedRole?.id === role.id ? 'text-primary-800' : 'text-slate-700'}`}>{role.name}</div>
                <div className="text-xs text-slate-500 truncate">{role.description}</div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                 <button 
                    onClick={(e) => handleCloneSpecificRole(e, role)}
                    className={`p-1.5 rounded transition-all ${selectedRole?.id === role.id ? 'text-primary-400 hover:text-primary-700 hover:bg-primary-100' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200 opacity-0 group-hover:opacity-100'}`}
                    title="Clone Role"
                  >
                    <Copy size={14} />
                  </button>
                 {role.isSystem && <Lock size={14} className="text-slate-400 ml-1" title="Core System Role" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Permissions Matrix */}
      <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-800">{selectedRole.name}</h3>
              {selectedRole.isSystem && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200">System Core</span>}
            </div>
            <p className="text-sm text-slate-500 mt-1">{selectedRole.description}</p>
          </div>
          <div className="flex gap-2">
            {!isEditing && (
              <button onClick={cloneRole} className="flex items-center gap-1.5 px-3 py-2 text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 text-sm">
                <Copy size={16} /> Clone
              </button>
            )}
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="flex items-center gap-1.5 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm shadow-sm">
                <Edit2 size={16} /> Edit Permissions
              </button>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => { setIsEditing(false); setLocalPermissions(JSON.parse(JSON.stringify(selectedRole.permissions))); }} className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm">Cancel</button>
                <button onClick={savePermissions} className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm shadow-sm">
                  <Save size={16} /> Save Changes
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider px-4">
              <span>Page / Module</span>
              <span>Access Control</span>
            </div>
            {localPermissions.map((perm: any) => (
              <div key={perm.pageId} className={`bg-white rounded-lg border ${perm.access ? 'border-slate-200' : 'border-slate-100 opacity-70'} overflow-hidden transition-all`}>
                <div className="flex items-center justify-between p-4 bg-white">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${perm.access ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                    <span className="font-semibold text-slate-700">{perm.pageId}</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={perm.access} 
                      disabled={!isEditing}
                      onChange={(e) => handlePermissionChange(perm.pageId, 'access', e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                {perm.access && perm.tabs && Object.keys(perm.tabs).length > 0 && (
                  <div className="px-4 py-3 border-t border-slate-100 bg-slate-50 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.keys(perm.tabs).map(tabKey => (
                      <label key={tabKey} className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${perm.tabs[tabKey] ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-slate-300'}`}>
                          {perm.tabs[tabKey] && <CheckCircle size={10} />}
                        </div>
                        <input 
                          type="checkbox" 
                          className="hidden" 
                          checked={perm.tabs[tabKey]} 
                          disabled={!isEditing}
                          onChange={(e) => handlePermissionChange(perm.pageId, tabKey, e.target.checked)}
                        />
                        <span className={`text-sm capitalize ${perm.tabs[tabKey] ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>{tabKey.replace('_', ' ')}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AuditTab: React.FC<{ logs: AuditLog[]; type: 'HISTORY' | 'SECURITY' }> = ({ logs, type }) => {
  const [filter, setFilter] = useState('');

  const filteredLogs = logs.filter(log => {
    const isSecurityLog = log.actionType === 'Security Alert' || log.actionType === 'Login' || log.actionType === 'Permission Change';
    const typeMatch = type === 'SECURITY' ? isSecurityLog : !isSecurityLog;

    const searchMatch = 
      log.userName.toLowerCase().includes(filter.toLowerCase()) ||
      log.details.toLowerCase().includes(filter.toLowerCase()) ||
      log.target.toLowerCase().includes(filter.toLowerCase());

    return typeMatch && searchMatch;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder={`Search ${type === 'SECURITY' ? 'security' : 'audit'} logs...`}
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
            <Filter size={16} /> Filter Date
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Timestamp</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">User</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Action</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Target</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Details</th>
              {type === 'SECURITY' && <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">IP Address</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm text-slate-500 font-mono text-xs">{log.timestamp}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">{log.userName}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                    log.actionType === 'Delete' || log.actionType === 'Security Alert' ? 'bg-red-50 text-red-700 border-red-100' :
                    log.actionType === 'Create' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    log.actionType === 'Update' || log.actionType === 'Permission Change' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                    'bg-blue-50 text-blue-700 border-blue-100'
                  }`}>
                    {log.actionType}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{log.target}</td>
                <td className="px-6 py-4 text-sm text-slate-600 max-w-md truncate" title={log.details}>{log.details}</td>
                {type === 'SECURITY' && <td className="px-6 py-4 text-sm text-slate-500 font-mono text-xs">{log.ipAddress}</td>}
              </tr>
            ))}
            {filteredLogs.length === 0 && (
              <tr>
                <td colSpan={type === 'SECURITY' ? 6 : 5} className="px-6 py-12 text-center text-slate-400">
                  No logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SystemManagement: React.FC<SystemManagementProps> = ({ permissions }) => {
  const [activeTab, setActiveTab] = useState<ManagementTab>('USERS');
  const [users, setUsers] = useState<SystemUser[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  
  // Refresh Data
  const refreshData = () => {
    setUsers(db.getUsers());
    setRoles(db.getRoles());
    setLogs(db.getLogs());
  };

  useEffect(() => {
    refreshData();
    if (permissions.view_users) setActiveTab('USERS');
    else if (permissions.manage_roles) setActiveTab('ROLES');
    else if (permissions.view_logs) setActiveTab('HISTORY');
    else if (permissions.view_security) setActiveTab('SECURITY');
  }, [permissions]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-800">System Management</h1>
            <p className="text-sm text-slate-500">Manage users, roles, permissions and view audit logs.</p>
        </div>
      </div>

      {/* Custom Tab Navigation */}
      <div className="border-b border-slate-200">
        <nav className="flex space-x-8" aria-label="Tabs">
            {permissions.view_users && (
              <button
                  onClick={() => setActiveTab('USERS')}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'USERS' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
              >
                  <Users size={18} /> System Users
              </button>
            )}
            {permissions.manage_roles && (
              <button
                  onClick={() => setActiveTab('ROLES')}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'ROLES' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
              >
                  <Shield size={18} /> Powers & Roles
              </button>
            )}
            {permissions.view_logs && (
              <button
                  onClick={() => setActiveTab('HISTORY')}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'HISTORY' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
              >
                  <History size={18} /> History Actions
              </button>
            )}
            {permissions.view_security && (
              <button
                  onClick={() => setActiveTab('SECURITY')}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'SECURITY' ? 'border-red-500 text-red-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
              >
                  <AlertOctagon size={18} /> Security Audit
              </button>
            )}
        </nav>
      </div>

      <div className="animate-fade-in">
          {activeTab === 'USERS' && permissions.view_users && <UsersTab users={users} roles={roles} refreshData={refreshData} />}
          {activeTab === 'ROLES' && permissions.manage_roles && <RolesTab roles={roles} refreshData={refreshData} />}
          {activeTab === 'HISTORY' && permissions.view_logs && <AuditTab logs={logs} type="HISTORY" />}
          {activeTab === 'SECURITY' && permissions.view_security && <AuditTab logs={logs} type="SECURITY" />}
      </div>
    </div>
  );
};

export default SystemManagement;
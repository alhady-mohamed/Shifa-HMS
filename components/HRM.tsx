import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Briefcase, 
  Calendar, 
  DollarSign, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MoreVertical,
  Plus,
  X,
  FileText,
  UserCheck
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart,
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { db } from '../services/mockDatabase';
import { Employee, LeaveRequest } from '../types';
import StatsCard from './StatsCard';

type HRMTab = 'DASHBOARD' | 'EMPLOYEES' | 'LEAVES' | 'PAYROLL';

interface HRMProps {
  permissions: { [key: string]: boolean };
}

const HRM: React.FC<HRMProps> = ({ permissions }) => {
  const [activeTab, setActiveTab] = useState<HRMTab>('DASHBOARD');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);

  const refreshData = () => {
    setEmployees(db.getEmployees());
    setLeaves(db.getLeaveRequests());
  };

  useEffect(() => {
    refreshData();
    // Set default tab based on permission
    if (permissions.view_dashboard) setActiveTab('DASHBOARD');
    else if (permissions.view_employees) setActiveTab('EMPLOYEES');
    else if (permissions.view_leaves) setActiveTab('LEAVES');
    else if (permissions.view_payroll) setActiveTab('PAYROLL');
  }, [permissions]);

  return (
    <div className="space-y-6 animate-fade-in">
       {/* HRM Header */}
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
             <Briefcase className="text-primary-600" /> Human Resources
           </h1>
           <p className="text-sm text-slate-500 mt-1">Manage staff, leave requests, payroll, and organization.</p>
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
           {permissions.view_dashboard && (
             <button 
               onClick={() => setActiveTab('DASHBOARD')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'DASHBOARD' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Dashboard
             </button>
           )}
           {permissions.view_employees && (
             <button 
               onClick={() => setActiveTab('EMPLOYEES')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'EMPLOYEES' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Employees
             </button>
           )}
           {permissions.view_leaves && (
             <button 
               onClick={() => setActiveTab('LEAVES')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'LEAVES' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Leaves
             </button>
           )}
           {permissions.view_payroll && (
             <button 
               onClick={() => setActiveTab('PAYROLL')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'PAYROLL' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Payroll
             </button>
           )}
        </div>
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'DASHBOARD' && permissions.view_dashboard && <HRMDashboard employees={employees} leaves={leaves} />}
        {activeTab === 'EMPLOYEES' && permissions.view_employees && <EmployeeList employees={employees} refreshData={refreshData} canCreate={permissions.create_employee} />}
        {activeTab === 'LEAVES' && permissions.view_leaves && <LeaveManagement employees={employees} leaves={leaves} refreshData={refreshData} canManage={permissions.manage_leaves} />}
        {activeTab === 'PAYROLL' && permissions.view_payroll && <PayrollView employees={employees} />}
      </div>
    </div>
  );
};

// --- SUB-COMPONENT: HR DASHBOARD ---
const HRMDashboard: React.FC<{ employees: Employee[]; leaves: LeaveRequest[] }> = ({ employees, leaves }) => {
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const onLeaveEmployees = employees.filter(e => e.status === 'On Leave').length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const totalPayroll = employees.reduce((sum, emp) => sum + emp.salary, 0);

  // Chart Data: Department Distribution
  const deptData = employees.reduce((acc, curr) => {
    acc[curr.department] = (acc[curr.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(deptData).map(key => ({
    name: key,
    value: deptData[key]
  }));

  const COLORS = ['#0ea5e9', '#6366f1', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Employees" 
          value={employees.length} 
          icon={Users} 
          colorClass="bg-blue-500"
        />
        <StatsCard 
          title="On Leave" 
          value={onLeaveEmployees} 
          icon={UserCheck} 
          colorClass="bg-amber-500"
        />
        <StatsCard 
          title="Pending Leaves" 
          value={pendingLeaves} 
          icon={Clock} 
          colorClass="bg-indigo-500"
        />
        <StatsCard 
          title="Monthly Payroll" 
          value={`$${totalPayroll.toLocaleString()}`} 
          icon={DollarSign} 
          colorClass="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h3 className="text-lg font-bold text-slate-800 mb-6">Staff by Department</h3>
           <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieData}
                   innerRadius={60}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip />
                 <Legend />
               </PieChart>
             </ResponsiveContainer>
           </div>
         </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
               <button className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors text-left group">
                  <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm text-primary-600 group-hover:text-primary-700">
                     <UserPlus size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800">Onboard Employee</h4>
                  <p className="text-xs text-slate-500 mt-1">Add new staff to the directory.</p>
               </button>
               <button className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors text-left group">
                  <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm text-emerald-600 group-hover:text-emerald-700">
                     <FileText size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800">Generate Report</h4>
                  <p className="text-xs text-slate-500 mt-1">Download monthly HR summary.</p>
               </button>
               <button className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors text-left group">
                  <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm text-amber-600 group-hover:text-amber-700">
                     <Calendar size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800">Attendance Log</h4>
                  <p className="text-xs text-slate-500 mt-1">Review daily check-ins.</p>
               </button>
               <button className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors text-left group">
                  <div className="p-2 bg-white rounded-lg w-fit mb-3 shadow-sm text-red-600 group-hover:text-red-700">
                     <DollarSign size={24} />
                  </div>
                  <h4 className="font-bold text-slate-800">Process Salary</h4>
                  <p className="text-xs text-slate-500 mt-1">Approve pending payroll.</p>
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENT: EMPLOYEE LIST ---
const EmployeeList: React.FC<{ employees: Employee[], refreshData: () => void, canCreate: boolean }> = ({ employees, refreshData, canCreate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = employees.filter(e => 
    e.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search employees..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
        {canCreate && (
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus size={18} /> Add Employee
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Employee</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Role / Dept</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Join Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(emp => (
              <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200">
                      {emp.firstName.charAt(0)}{emp.lastName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{emp.firstName} {emp.lastName}</div>
                      <div className="text-xs text-slate-500">{emp.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-slate-800">{emp.role}</div>
                  <div className="text-xs text-slate-500">{emp.department}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                    emp.status === 'On Leave' ? 'bg-amber-100 text-amber-800' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {emp.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{emp.joinDate}</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                   <div>{emp.phone}</div>
                   <div className="text-xs text-slate-400">{emp.email}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <AddEmployeeModal onClose={() => setShowModal(false)} onSuccess={refreshData} />}
    </div>
  );
};

// --- SUB-COMPONENT: LEAVE MANAGEMENT ---
const LeaveManagement: React.FC<{ employees: Employee[], leaves: LeaveRequest[], refreshData: () => void, canManage: boolean }> = ({ employees, leaves, refreshData, canManage }) => {
  const getEmployeeName = (id: string) => {
    const emp = employees.find(e => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
  };

  const handleAction = (id: string, status: 'Approved' | 'Rejected') => {
    db.updateLeaveStatus(id, status);
    refreshData();
  };

  return (
    <div className="space-y-6">
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
             <h3 className="font-bold text-slate-800">Leave Requests</h3>
             <button className="text-sm text-primary-600 hover:underline">View History</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-white border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Employee</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Duration</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Reason</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.map(leave => (
                <tr key={leave.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">
                    {getEmployeeName(leave.employeeId)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{leave.type}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div>{leave.startDate} to</div>
                    <div>{leave.endDate}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 italic">"{leave.reason}"</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      leave.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                      leave.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {leave.status === 'Pending' && canManage && (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleAction(leave.id, 'Approved')}
                          className="p-1.5 bg-emerald-100 text-emerald-600 rounded hover:bg-emerald-200" title="Approve">
                          <CheckCircle size={16} />
                        </button>
                        <button 
                          onClick={() => handleAction(leave.id, 'Rejected')}
                          className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200" title="Reject">
                          <XCircle size={16} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {leaves.length === 0 && (
                 <tr><td colSpan={6} className="text-center py-12 text-slate-400">No leave requests found.</td></tr>
              )}
            </tbody>
          </table>
       </div>
    </div>
  );
};

// --- SUB-COMPONENT: PAYROLL VIEW ---
const PayrollView: React.FC<{ employees: Employee[] }> = ({ employees }) => {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div>
             <p className="text-slate-500 text-sm">Total Payroll for Oct 2023</p>
             <h2 className="text-2xl font-bold text-slate-800">${employees.reduce((acc, e) => acc + e.salary, 0).toLocaleString()}</h2>
          </div>
          <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 shadow-sm font-medium">
             Process Payments
          </button>
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Employee</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Role</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Base Salary</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Deductions (Est.)</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Net Pay</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map(emp => {
                 const tax = emp.salary * 0.05; // Dummy 5% tax
                 const net = emp.salary - tax;
                 return (
                  <tr key={emp.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{emp.firstName} {emp.lastName}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{emp.role}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">${emp.salary.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-red-500">-${tax.toFixed(2)}</td>
                    <td className="px-6 py-4 font-bold text-emerald-600">${net.toLocaleString()}</td>
                    <td className="px-6 py-4">
                       <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded">Draft</span>
                    </td>
                  </tr>
                 );
              })}
            </tbody>
          </table>
       </div>
    </div>
  );
};

// --- MODAL: ADD EMPLOYEE ---
const AddEmployeeModal: React.FC<{ onClose: () => void, onSuccess: () => void }> = ({ onClose, onSuccess }) => {
   const [formData, setFormData] = useState({
     firstName: '',
     lastName: '',
     email: '',
     phone: '',
     role: '',
     department: '',
     salary: '',
     employmentType: 'Full-Time'
   });

   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     db.addEmployee({
       ...formData,
       joinDate: new Date().toISOString().split('T')[0],
       salary: Number(formData.salary),
       status: 'Active',
       employmentType: formData.employmentType as any
     });
     onSuccess();
     onClose();
   };

   return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
        <div className="flex justify-between items-center mb-6">
           <h3 className="text-xl font-bold text-slate-800">New Employee</h3>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                 <input required type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                 <input required type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
              </div>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                 <input required type="email" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                 <input required type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Role / Job Title</label>
                 <input required type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} placeholder="e.g. Nurse" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                 <select required className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none bg-white"
                   value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                     <option value="">Select...</option>
                     <option value="Medical">Medical</option>
                     <option value="Nursing">Nursing</option>
                     <option value="Administration">Administration</option>
                     <option value="Pharmacy">Pharmacy</option>
                     <option value="Cleaning">Cleaning</option>
                 </select>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Salary ($)</label>
                 <input required type="number" className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" 
                   value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Employment Type</label>
                 <select className="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none bg-white"
                   value={formData.employmentType} onChange={e => setFormData({...formData, employmentType: e.target.value})}>
                     <option value="Full-Time">Full-Time</option>
                     <option value="Part-Time">Part-Time</option>
                     <option value="Contract">Contract</option>
                 </select>
              </div>
           </div>

           <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
              <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200">Cancel</button>
              <button type="submit" className="px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-sm">Onboard Employee</button>
           </div>
        </form>
      </div>
    </div>
   );
};

export default HRM;
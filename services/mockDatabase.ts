import { Patient, Doctor, Appointment, Bill, Gender, AppointmentStatus, SystemUser, Role, AuditLog, LogType, SystemNotification, Expense, Employee, LeaveRequest, ClinicSettings } from '../types';

// Mock Data Initialization
const INITIAL_PATIENTS: Patient[] = [
  { id: 'P001', name: 'Ahmed Mohamed', age: 45, gender: Gender.Male, phone: '+252 61 555 0001', medicalCondition: 'Hypertension', registeredDate: '2023-10-15' },
  { id: 'P002', name: 'Fadumo Ali', age: 28, gender: Gender.Female, phone: '+252 61 555 0002', medicalCondition: 'Prenatal Care', registeredDate: '2023-10-18' },
  { id: 'P003', name: 'Liban Yasin', age: 35, gender: Gender.Male, phone: '+252 61 555 0003', medicalCondition: 'Diabetes', registeredDate: '2023-10-20' },
  { id: 'P004', name: 'Hodan Yusuf', age: 62, gender: Gender.Female, phone: '+252 61 555 0004', medicalCondition: 'Arthritis', registeredDate: '2023-10-22' }
];

const INITIAL_DOCTORS: Doctor[] = [
  { 
    id: 'D001', 
    name: 'Dr. Abdi Hassan', 
    specialization: 'Cardiologist', 
    availableDays: ['Mon', 'Wed', 'Fri'],
    email: 'abdi.hassan@shifahms.com',
    phone: '+252 61 555 9901',
    bio: 'Dr. Abdi Hassan is a senior Cardiologist with over 15 years of experience in treating complex cardiovascular conditions. He completed his residency at Mogadishu Specialty Hospital and has published several papers on hypertension management in East Africa.',
    experience: 15,
    rating: 4.8,
    totalPatients: 1240
  },
  { 
    id: 'D002', 
    name: 'Dr. Maryam Omar', 
    specialization: 'Pediatrician', 
    availableDays: ['Tue', 'Thu', 'Sat'],
    email: 'maryam.omar@shifahms.com',
    phone: '+252 61 555 9902',
    bio: 'Dr. Maryam is a compassionate Pediatrician dedicated to the well-being of children. She specializes in neonatal care and childhood infectious diseases. She is beloved by parents for her patient and thorough approach.',
    experience: 8,
    rating: 4.9,
    totalPatients: 850
  },
  { 
    id: 'D003', 
    name: 'Dr. Khalid Warsame', 
    specialization: 'General Practitioner', 
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    email: 'khalid.warsame@shifahms.com',
    phone: '+252 61 555 9903',
    bio: 'Dr. Khalid serves as our lead GP, handling day-to-day consultations and primary care. He has a broad knowledge base and is excellent at diagnosing early symptoms and referring patients to specialists when needed.',
    experience: 5,
    rating: 4.5,
    totalPatients: 2100
  }
];

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'E001', firstName: 'Abdi', lastName: 'Hassan', email: 'abdi.hassan@shifahms.com', phone: '+252 61 555 9901', role: 'Cardiologist', department: 'Medical', joinDate: '2018-03-12', salary: 2500, status: 'Active', employmentType: 'Full-Time' },
  { id: 'E002', firstName: 'Maryam', lastName: 'Omar', email: 'maryam.omar@shifahms.com', phone: '+252 61 555 9902', role: 'Pediatrician', department: 'Medical', joinDate: '2019-06-15', salary: 2300, status: 'Active', employmentType: 'Full-Time' },
  { id: 'E003', firstName: 'Khalid', lastName: 'Warsame', email: 'khalid.warsame@shifahms.com', phone: '+252 61 555 9903', role: 'General Practitioner', department: 'Medical', joinDate: '2021-01-10', salary: 1800, status: 'Active', employmentType: 'Full-Time' },
  { id: 'E004', firstName: 'Aisha', lastName: 'Farah', email: 'aisha.nursing@shifahms.com', phone: '+252 61 555 9904', role: 'Head Nurse', department: 'Nursing', joinDate: '2020-05-20', salary: 1200, status: 'Active', employmentType: 'Full-Time' },
  { id: 'E005', firstName: 'Omar', lastName: 'Yusuf', email: 'omar.admin@shifahms.com', phone: '+252 61 555 9905', role: 'Receptionist', department: 'Administration', joinDate: '2022-02-14', salary: 600, status: 'Active', employmentType: 'Part-Time' },
  { id: 'E006', firstName: 'Fatima', lastName: 'Noor', email: 'fatima.pharm@shifahms.com', phone: '+252 61 555 9906', role: 'Pharmacist', department: 'Pharmacy', joinDate: '2021-08-01', salary: 1500, status: 'On Leave', employmentType: 'Full-Time' },
];

const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
  { id: 'LR001', employeeId: 'E006', type: 'Sick', startDate: '2023-10-25', endDate: '2023-10-28', reason: 'Flu symptoms', status: 'Approved', requestDate: '2023-10-24' },
  { id: 'LR002', employeeId: 'E004', type: 'Vacation', startDate: '2023-11-01', endDate: '2023-11-14', reason: 'Family trip', status: 'Pending', requestDate: '2023-10-20' }
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'A001', patientId: 'P001', doctorId: 'D001', date: '2023-10-25', time: '09:00', status: AppointmentStatus.Scheduled, notes: 'Regular checkup' },
  { id: 'A002', patientId: 'P002', doctorId: 'D002', date: '2023-10-26', time: '10:30', status: AppointmentStatus.Completed }
];

const INITIAL_BILLS: Bill[] = [
  { 
    id: 'INV-2023-001', 
    patientId: 'P001', 
    amount: 60, 
    status: 'Paid', 
    description: 'General Consultation', 
    date: '2023-10-25',
    dueDate: '2023-10-25',
    paymentMethod: 'Cash',
    subTotal: 60,
    taxRate: 0,
    taxAmount: 0,
    items: [
      { id: '1', description: 'Consultation Fee', quantity: 1, unitPrice: 50, total: 50 },
      { id: '2', description: 'Registration Fee', quantity: 1, unitPrice: 10, total: 10 }
    ]
  },
  { 
    id: 'INV-2023-002', 
    patientId: 'P002', 
    amount: 150, 
    status: 'Pending', 
    description: 'Prenatal Lab Tests', 
    date: '2023-10-26',
    dueDate: '2023-11-02',
    paymentMethod: 'Insurance',
    subTotal: 150,
    taxRate: 0,
    taxAmount: 0,
    items: [
      { id: '1', description: 'Complete Blood Count', quantity: 1, unitPrice: 30, total: 30 },
      { id: '2', description: 'Ultrasound Scan', quantity: 1, unitPrice: 120, total: 120 }
    ]
  }
];

const INITIAL_EXPENSES: Expense[] = [
  { id: 'EXP-001', title: 'Monthly Clinic Rent', category: 'Utilities', amount: 1200, date: '2023-10-01', status: 'Paid', description: 'Rent for October 2023' },
  { id: 'EXP-002', title: 'Medical Supplies', category: 'Inventory', amount: 450, date: '2023-10-15', status: 'Paid', description: 'Gloves, Syringes, Bandages' },
  { id: 'EXP-003', title: 'Staff Salary - Nurse', category: 'Salary', amount: 800, date: '2023-10-25', status: 'Pending', description: 'Salary for Aisha' }
];

const INITIAL_USERS: SystemUser[] = [
  { id: 'U001', fullName: 'Admin User', username: 'admin', email: 'admin@shifahms.com', roleId: 'R001', status: 'Active', lastLogin: '2023-10-24 14:30' },
  { id: 'U002', fullName: 'Dr. Abdi Hassan', username: 'drabdi', email: 'abdi@shifahms.com', roleId: 'R002', status: 'Active', lastLogin: '2023-10-25 08:15' }
];

const INITIAL_ROLES: Role[] = [
  {
    id: 'R001',
    name: 'Administrator',
    description: 'Full access to all system modules',
    isSystem: true,
    permissions: [
      { pageId: 'DASHBOARD', access: true, tabs: {} },
      { pageId: 'PATIENTS', access: true, tabs: { view_list: true, create: true, view_details: true, edit: true, delete: true } },
      { pageId: 'DOCTORS', access: true, tabs: { view_list: true, view_profile: true } },
      { pageId: 'APPOINTMENTS', access: true, tabs: { view_list: true, view_calendar: true, create: true, edit: true, cancel: true, delete: true } },
      { pageId: 'BILLING', access: true, tabs: { view_dashboard: true, view_invoices: true, create_invoice: true, view_expenses: true, create_expense: true } },
      { pageId: 'HRM', access: true, tabs: { view_dashboard: true, view_employees: true, create_employee: true, view_leaves: true, manage_leaves: true, view_payroll: true } },
      { pageId: 'MANAGEMENT', access: true, tabs: { view_users: true, manage_roles: true, view_logs: true, view_security: true } },
      { pageId: 'SETTINGS', access: true, tabs: { view_general: true, manage_general: true } }
    ]
  },
  {
    id: 'R002',
    name: 'Doctor',
    description: 'Access to patient records and appointments',
    isSystem: false,
    permissions: [
      { pageId: 'DASHBOARD', access: true, tabs: {} },
      { pageId: 'PATIENTS', access: true, tabs: { view_list: true, create: true, view_details: true, edit: true, delete: false } },
      { pageId: 'DOCTORS', access: true, tabs: { view_list: true, view_profile: true } },
      { pageId: 'APPOINTMENTS', access: true, tabs: { view_list: true, view_calendar: true, create: true, edit: true, cancel: true, delete: false } },
      { pageId: 'BILLING', access: false, tabs: {} },
      { pageId: 'HRM', access: false, tabs: {} },
      { pageId: 'MANAGEMENT', access: false, tabs: {} },
      { pageId: 'SETTINGS', access: true, tabs: { view_general: false, manage_general: false } }
    ]
  },
  {
    id: 'R003',
    name: 'Receptionist',
    description: 'Manage appointments and registration',
    isSystem: false,
    permissions: [
      { pageId: 'DASHBOARD', access: true, tabs: {} },
      { pageId: 'PATIENTS', access: true, tabs: { view_list: true, create: true, view_details: true, edit: false, delete: false } },
      { pageId: 'DOCTORS', access: true, tabs: { view_list: true, view_profile: true } },
      { pageId: 'APPOINTMENTS', access: true, tabs: { view_list: true, view_calendar: true, create: true, edit: true, cancel: true, delete: false } },
      { pageId: 'BILLING', access: true, tabs: { view_dashboard: true, view_invoices: true, create_invoice: true, view_expenses: false, create_expense: false } },
      { pageId: 'HRM', access: false, tabs: {} },
      { pageId: 'MANAGEMENT', access: false, tabs: {} },
      { pageId: 'SETTINGS', access: true, tabs: { view_general: false, manage_general: false } }
    ]
  }
];

const INITIAL_SETTINGS: ClinicSettings = {
  name: 'Shifa HMS',
  address: '123 Health Street, Mogadishu, Somalia',
  phone: '+252 61 555 0000',
  email: 'info@shifahms.com',
  currency: 'USD',
  timezone: 'GMT+3',
  website: 'www.shifahms.com',
  taxRate: 0
};

const INITIAL_LOGS: AuditLog[] = [
  { id: 'L001', userId: 'U001', userName: 'Admin User', actionType: 'Login', target: 'System', details: 'Successful login', timestamp: '2023-10-24 14:30', ipAddress: '192.168.1.1' }
];

const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  { id: 'N001', title: 'System Backup Successful', message: 'Daily database backup completed successfully at 02:00 AM.', type: 'SUCCESS', category: 'SYSTEM', timestamp: '2023-10-26 02:00', isRead: false },
  { id: 'N002', title: 'Low Stock Alert', message: 'Inventory for "Paracetamol 500mg" is running low (below 50 units).', type: 'WARNING', category: 'ADMIN', timestamp: '2023-10-25 16:45', isRead: false },
  { id: 'N003', title: 'New Lab Results', message: 'Lab results for Patient #P002 (Fadumo Ali) are ready for review.', type: 'INFO', category: 'CLINICAL', timestamp: '2023-10-25 14:20', isRead: true },
  { id: 'N004', title: 'Failed Login Attempt', message: 'Multiple failed login attempts detected from IP 192.168.1.45.', type: 'ERROR', category: 'SYSTEM', timestamp: '2023-10-24 09:15', isRead: true },
  { id: 'N005', title: 'Pending Invoice Approval', message: 'Invoice #INV-2023-002 requires manager approval for refund processing.', type: 'WARNING', category: 'BILLING', timestamp: '2023-10-24 11:00', isRead: false }
];

class MockDatabase {
  private patients: Patient[] = [...INITIAL_PATIENTS];
  private doctors: Doctor[] = [...INITIAL_DOCTORS];
  private appointments: Appointment[] = [...INITIAL_APPOINTMENTS];
  private bills: Bill[] = [...INITIAL_BILLS];
  private expenses: Expense[] = [...INITIAL_EXPENSES];
  private employees: Employee[] = [...INITIAL_EMPLOYEES];
  private leaveRequests: LeaveRequest[] = [...INITIAL_LEAVE_REQUESTS];
  private users: SystemUser[] = [...INITIAL_USERS];
  private roles: Role[] = [...INITIAL_ROLES];
  private settings: ClinicSettings = { ...INITIAL_SETTINGS };
  private logs: AuditLog[] = [...INITIAL_LOGS];
  private notifications: SystemNotification[] = [...INITIAL_NOTIFICATIONS];

  // Stats
  getStats() {
    return {
      totalPatients: this.patients.length,
      totalDoctors: this.doctors.length,
      pendingAppointments: this.appointments.filter(a => a.status === AppointmentStatus.Scheduled).length,
      totalRevenue: this.bills.filter(b => b.status === 'Paid').reduce((acc, curr) => acc + curr.amount, 0)
    };
  }

  // Patients
  getPatients() { return this.patients; }
  
  addPatient(patient: Omit<Patient, 'id' | 'registeredDate'>) {
    const newPatient: Patient = {
      ...patient,
      id: `P${String(this.patients.length + 1).padStart(3, '0')}`,
      registeredDate: new Date().toISOString().split('T')[0]
    };
    this.patients.push(newPatient);
    this.logAction('Create', 'Patients', `Registered patient ${newPatient.name}`);
    return newPatient;
  }

  // Doctors
  getDoctors() { return this.doctors; }

  // Appointments
  getAppointments() { return this.appointments; }
  
  addAppointment(apt: Omit<Appointment, 'id' | 'status'>) {
    const newApt: Appointment = {
      ...apt,
      id: `A${String(this.appointments.length + 1).padStart(3, '0')}`,
      status: AppointmentStatus.Scheduled
    };
    this.appointments.push(newApt);
    this.logAction('Create', 'Appointments', `Scheduled appointment for patient ID ${apt.patientId}`);
    return newApt;
  }

  updateAppointment(updatedApt: Appointment) {
    this.appointments = this.appointments.map(apt => apt.id === updatedApt.id ? updatedApt : apt);
    this.logAction('Update', 'Appointments', `Updated appointment ${updatedApt.id}`);
  }

  deleteAppointment(id: string) {
    this.appointments = this.appointments.filter(a => a.id !== id);
    this.logAction('Delete', 'Appointments', `Deleted appointment ${id}`);
  }

  // Bills (Invoices)
  getBills() { return this.bills; }
  
  addBill(bill: Omit<Bill, 'id'>) {
    const newBill: Bill = {
      ...bill,
      id: `INV-${new Date().getFullYear()}-${String(this.bills.length + 1).padStart(3, '0')}`
    };
    this.bills.push(newBill);
    this.logAction('Create', 'Billing', `Created invoice for patient ID ${bill.patientId}`);
    return newBill;
  }

  updateBillStatus(id: string, status: 'Paid' | 'Pending' | 'Overdue') {
    const bill = this.bills.find(b => b.id === id);
    if (bill) {
      bill.status = status;
      this.logAction('Update', 'Billing', `Updated invoice ${id} status to ${status}`);
    }
  }

  // Expenses
  getExpenses() { return this.expenses; }

  addExpense(expense: Omit<Expense, 'id'>) {
    const newExpense: Expense = {
      ...expense,
      id: `EXP-${String(this.expenses.length + 1).padStart(3, '0')}`
    };
    this.expenses.push(newExpense);
    this.logAction('Create', 'Finance', `Added expense: ${expense.title}`);
    return newExpense;
  }

  deleteExpense(id: string) {
    this.expenses = this.expenses.filter(e => e.id !== id);
    this.logAction('Delete', 'Finance', `Deleted expense ${id}`);
  }

  // HRM - Employees
  getEmployees() { return this.employees; }
  
  addEmployee(emp: Omit<Employee, 'id'>) {
    const newEmp: Employee = {
      ...emp,
      id: `E${String(this.employees.length + 1).padStart(3, '0')}`
    };
    this.employees.push(newEmp);
    this.logAction('Create', 'HRM', `Hired new employee: ${emp.firstName} ${emp.lastName}`);
    return newEmp;
  }

  // HRM - Leave Requests
  getLeaveRequests() { return this.leaveRequests.sort((a,b) => new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime()); }

  addLeaveRequest(req: Omit<LeaveRequest, 'id' | 'requestDate' | 'status'>) {
    const newReq: LeaveRequest = {
      ...req,
      id: `LR${String(this.leaveRequests.length + 1).padStart(3, '0')}`,
      status: 'Pending',
      requestDate: new Date().toISOString().split('T')[0]
    };
    this.leaveRequests.unshift(newReq);
    this.logAction('Create', 'HRM', `Leave request submitted for Employee ID: ${req.employeeId}`);
    return newReq;
  }

  updateLeaveStatus(id: string, status: 'Approved' | 'Rejected') {
    const req = this.leaveRequests.find(r => r.id === id);
    if (req) {
      req.status = status;
      
      // If approved, update employee status if today is within range (simplified logic)
      if (status === 'Approved') {
        const emp = this.employees.find(e => e.id === req.employeeId);
        if (emp) {
            // In a real app, we'd check dates properly. 
            // Here we just set them to 'On Leave' if approved to demo the status change.
            emp.status = 'On Leave';
        }
      }
      this.logAction('Update', 'HRM', `Leave request ${id} was ${status}`);
    }
  }

  // Users & Roles (Management)
  getUsers() { return this.users; }
  getRoles() { return this.roles; }
  getLogs() { return this.logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()); }

  addUser(user: Omit<SystemUser, 'id' | 'lastLogin'>) {
    const newUser: SystemUser = {
      ...user,
      id: `U${String(this.users.length + 1).padStart(3, '0')}`,
      lastLogin: undefined
    };
    this.users.push(newUser);
    this.logAction('Create', 'Management', `Created user ${newUser.username}`);
    return newUser;
  }

  updateUser(updatedUser: SystemUser) {
    this.users = this.users.map(u => u.id === updatedUser.id ? updatedUser : u);
    this.logAction('Update', 'Management', `Updated user ${updatedUser.username}`);
  }

  toggleUserLock(id: string) {
    const user = this.users.find(u => u.id === id);
    if (user) {
      user.status = user.status === 'Locked' ? 'Active' : 'Locked';
      this.logAction('Security Alert', 'Management', `${user.status === 'Locked' ? 'Locked' : 'Unlocked'} user ${user.username}`);
    }
  }

  addRole(role: Omit<Role, 'id'>) {
    const newRole: Role = {
      ...role,
      id: `R${String(this.roles.length + 1).padStart(3, '0')}`
    };
    this.roles.push(newRole);
    this.logAction('Create', 'Management', `Created role ${newRole.name}`);
    return newRole;
  }

  updateRole(updatedRole: Role) {
    this.roles = this.roles.map(r => r.id === updatedRole.id ? updatedRole : r);
    this.logAction('Permission Change', 'Management', `Updated permissions for role ${updatedRole.name}`);
  }

  // Settings
  getClinicSettings() { return this.settings; }
  
  updateClinicSettings(newSettings: ClinicSettings) {
    this.settings = newSettings;
    this.logAction('Update', 'Settings', 'Updated clinic profile configuration');
  }

  // Notifications
  getNotifications() {
    return this.notifications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  markNotificationAsRead(id: string) {
    const note = this.notifications.find(n => n.id === id);
    if (note) note.isRead = true;
  }

  markAllNotificationsAsRead() {
    this.notifications.forEach(n => n.isRead = true);
  }

  deleteNotification(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }

  // Authentication
  async authenticateUser(username: string): Promise<{ success: boolean; user?: SystemUser; message?: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.users.find(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (!user) {
          resolve({ success: false, message: 'Invalid username or password' });
          return;
        }

        if (user.status === 'Locked') {
           this.logAction('Security Alert', 'Login', `Failed login attempt on locked account: ${username}`);
           resolve({ success: false, message: 'Account is locked. Contact administrator.' });
           return;
        }

        if (user.status === 'Disabled') {
           resolve({ success: false, message: 'Account is disabled.' });
           return;
        }

        // Simulate successful login
        this.logAction('Login', 'System', `User ${user.username} logged in successfully`);
        
        // Update last login in local state (doesn't persist across reloads in mock)
        user.lastLogin = new Date().toLocaleString();
        
        resolve({ success: true, user });
      }, 1000);
    });
  }

  private logAction(actionType: LogType, target: string, details: string) {
    const newLog: AuditLog = {
      id: `L${String(this.logs.length + 1).padStart(3, '0')}`,
      userId: 'U001',
      userName: 'System',
      actionType,
      target,
      details,
      timestamp: new Date().toISOString(),
      ipAddress: '127.0.0.1'
    };
    this.logs.unshift(newLog);
  }
}

export const db = new MockDatabase();
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Calendar, 
  CreditCard, 
  Bell, 
  Search, 
  Menu,
  Activity,
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  List,
  Eye,
  X,
  Settings,
  LogOut,
  Ban,
  ArrowLeft,
  Mail,
  Phone,
  Star,
  Clock,
  MapPin,
  Award,
  Briefcase
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

import { ViewState, Patient, Doctor, Appointment, SystemUser, Role, AppointmentStatus } from './types';
import { db } from './services/mockDatabase';
import PatientRegistration from './components/PatientRegistration';
import AppointmentScheduling from './components/AppointmentScheduling';
import StatsCard from './components/StatsCard';
import AppointmentCalendar from './components/AppointmentCalendar';
import FinanceBilling from './components/FinanceBilling';
import SystemManagement from './components/SystemManagement';
import LoginScreen from './components/LoginScreen';
import NotificationsView from './components/NotificationsView';
import HRM from './components/HRM';
import SettingsView from './components/SettingsView';

// --- SUB-COMPONENTS FOR VIEWS ---

// 1. DASHBOARD VIEW
const DashboardView = () => {
  const stats = db.getStats();
  
  const data = [
    { name: 'Mon', patients: 4 },
    { name: 'Tue', patients: 3 },
    { name: 'Wed', patients: 2 },
    { name: 'Thu', patients: 6 },
    { name: 'Fri', patients: 8 },
    { name: 'Sat', patients: 5 },
    { name: 'Sun', patients: 1 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Patients" 
          value={stats.totalPatients} 
          icon={Users} 
          trend="+12% from last month"
          colorClass="bg-primary-500"
        />
        <StatsCard 
          title="Active Doctors" 
          value={stats.totalDoctors} 
          icon={Stethoscope} 
          colorClass="bg-emerald-500"
        />
        <StatsCard 
          title="Pending Appointments" 
          value={stats.pendingAppointments} 
          icon={Calendar} 
          trend="5 today"
          colorClass="bg-amber-500"
        />
        <StatsCard 
          title="Total Revenue" 
          value={`$${stats.totalRevenue}`} 
          icon={CreditCard} 
          colorClass="bg-indigo-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Patient Visits (Weekly)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="patients" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue Analytics</h3>
           <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="#6366f1" strokeWidth={3} dot={{r: 4, fill: '#6366f1'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. PATIENTS VIEW
const PatientsView: React.FC<{ permissions: any }> = ({ permissions }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setPatients(db.getPatients());
  }, [showForm]); // Refresh when form closes

  if (!permissions.view_list) {
    return <div className="p-8 text-center text-slate-500">You do not have permission to view patients.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Patient Management</h1>
        {!showForm && permissions.create && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus size={20} />
            <span>Add Patient</span>
          </button>
        )}
      </div>

      {showForm ? (
        <PatientRegistration 
          onSuccess={() => setShowForm(false)} 
          onCancel={() => setShowForm(false)} 
        />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient Name</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Age/Gender</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Condition</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">#{patient.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-xs text-slate-400">Registered: {patient.registeredDate}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {patient.age} yrs / {patient.gender}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{patient.phone}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        {patient.medicalCondition}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-primary-600 hover:text-primary-800 cursor-pointer font-medium">
                      {permissions.view_details ? 'View Details' : ''}
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      No patients found. Add a new patient to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// 3. DOCTORS VIEW (Updated with Profile Detail)
const DoctorsView: React.FC<{ permissions: any }> = ({ permissions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const doctors = db.getDoctors();

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (!permissions.view_list) {
    return <div className="p-8 text-center text-slate-500">You do not have permission to view doctors.</div>;
  }

  if (selectedDoctor) {
    return (
      <div className="space-y-6 animate-fade-in">
        {/* Navigation & Header */}
        <div className="flex items-center gap-4">
           <button 
             onClick={() => setSelectedDoctor(null)}
             className="p-2 rounded-full hover:bg-slate-200 transition-colors text-slate-600"
           >
              <ArrowLeft size={24} />
           </button>
           <h1 className="text-2xl font-bold text-slate-800">Doctor Profile</h1>
        </div>

        {/* Profile Header Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
           <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-800 relative">
              <div className="absolute top-4 right-4 flex gap-2">
                 <button className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
                    Edit Profile
                 </button>
              </div>
           </div>
           <div className="px-8 pb-8">
              <div className="relative flex justify-between items-end -mt-12 mb-6">
                 <div className="flex items-end gap-6">
                    <div className="w-24 h-24 rounded-xl bg-white p-1 shadow-lg">
                       <div className="w-full h-full rounded-lg bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-400">
                          {selectedDoctor.imageUrl ? (
                             <img src={selectedDoctor.imageUrl} alt={selectedDoctor.name} className="w-full h-full object-cover rounded-lg" />
                          ) : (
                             selectedDoctor.name.charAt(0)
                          )}
                       </div>
                    </div>
                    <div className="mb-1">
                       <h2 className="text-2xl font-bold text-slate-800">{selectedDoctor.name}</h2>
                       <p className="text-primary-600 font-medium">{selectedDoctor.specialization}</p>
                    </div>
                 </div>
                 <button className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium shadow-sm hover:bg-primary-700 transition-colors">
                    Book Appointment
                 </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 border-t border-b border-slate-100 py-6 mb-8">
                 <div className="flex items-center gap-3 px-4">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                       <Award size={20} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 uppercase font-semibold">Experience</p>
                       <p className="font-bold text-slate-800">{selectedDoctor.experience || 5}+ Years</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 px-4 border-l border-slate-100">
                    <div className="p-2.5 bg-amber-50 text-amber-500 rounded-lg">
                       <Star size={20} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 uppercase font-semibold">Rating</p>
                       <p className="font-bold text-slate-800">{selectedDoctor.rating || 4.5}/5.0</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 px-4 border-l border-slate-100">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
                       <Users size={20} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 uppercase font-semibold">Patients</p>
                       <p className="font-bold text-slate-800">{selectedDoctor.totalPatients || 1000}+</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 px-4 border-l border-slate-100">
                    <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
                       <MapPin size={20} />
                    </div>
                    <div>
                       <p className="text-xs text-slate-500 uppercase font-semibold">Location</p>
                       <p className="font-bold text-slate-800">Main Branch</p>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 {/* Left Column: About & Contact */}
                 <div className="lg:col-span-2 space-y-8">
                    <div>
                       <h3 className="text-lg font-bold text-slate-800 mb-3">About Doctor</h3>
                       <p className="text-slate-600 leading-relaxed">
                          {selectedDoctor.bio || `Dr. ${selectedDoctor.name.split(' ')[1]} is a dedicated ${selectedDoctor.specialization} with years of experience in providing quality healthcare. They are committed to patient well-being and stay updated with the latest medical advancements.`}
                       </p>
                    </div>

                    <div>
                       <h3 className="text-lg font-bold text-slate-800 mb-4">Contact Information</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                             <div className="p-2 bg-white rounded-lg text-slate-600 shadow-sm">
                                <Mail size={18} />
                             </div>
                             <div>
                                <p className="text-xs text-slate-500">Email Address</p>
                                <p className="font-medium text-slate-800">{selectedDoctor.email || 'doctor@shifahms.com'}</p>
                             </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                             <div className="p-2 bg-white rounded-lg text-slate-600 shadow-sm">
                                <Phone size={18} />
                             </div>
                             <div>
                                <p className="text-xs text-slate-500">Phone Number</p>
                                <p className="font-medium text-slate-800">{selectedDoctor.phone || '+252 61 555 0000'}</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Right Column: Availability */}
                 <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                       <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <Clock size={20} className="text-slate-500" />
                          Availability
                       </h3>
                       <div className="space-y-3">
                          {weekDays.map(day => {
                             const isAvailable = selectedDoctor.availableDays.includes(day);
                             return (
                                <div key={day} className="flex justify-between items-center text-sm">
                                   <span className={`font-medium ${isAvailable ? 'text-slate-700' : 'text-slate-400'}`}>{day}</span>
                                   {isAvailable ? (
                                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs font-medium border border-emerald-100">
                                         09:00 AM - 05:00 PM
                                      </span>
                                   ) : (
                                      <span className="text-slate-400 bg-slate-100 px-2 py-0.5 rounded text-xs">Unavailable</span>
                                   )}
                                </div>
                             );
                          })}
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // LIST VIEW (Default)
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Medical Staff</h1>
        <div className="relative w-full sm:w-72">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search doctors by name or spec..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
      
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doc => (
            <div key={doc.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-primary-200 transition-all group flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-xl border border-primary-100 overflow-hidden">
                    {doc.imageUrl ? (
                       <img src={doc.imageUrl} alt={doc.name} className="w-full h-full object-cover" />
                    ) : (
                       doc.name.split(' ')[1]?.[0] || doc.name[0]
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-primary-600 transition-colors">{doc.name}</h3>
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 mt-1">
                      {doc.specialization}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-3">Weekly Availability</p>
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {weekDays.map(day => {
                    const isAvailable = doc.availableDays.includes(day);
                    return (
                      <div key={day} className="flex flex-col items-center gap-1.5">
                        <span className={`text-[10px] font-bold uppercase ${isAvailable ? 'text-slate-700' : 'text-slate-300'}`}>
                          {day.charAt(0)}
                        </span>
                        <div 
                          className={`w-2.5 h-2.5 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-slate-200'}`}
                          title={isAvailable ? 'Available' : 'Unavailable'}
                        ></div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-4 flex gap-2">
                   {permissions.view_profile && (
                     <button 
                       onClick={() => setSelectedDoctor(doc)}
                       className="flex-1 py-2 text-sm text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg font-medium transition-colors"
                     >
                       View Profile
                     </button>
                   )}
                   <button className="flex-1 py-2 text-sm text-white bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors shadow-sm">
                     Book Now
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
            <Search size={24} />
          </div>
          <h3 className="text-lg font-medium text-slate-800 mb-1">No doctors found</h3>
          <p className="text-slate-500">
            We couldn't find any doctors matching "{searchTerm}".
          </p>
        </div>
      )}
    </div>
  );
};

// 4. APPOINTMENTS VIEW
const AppointmentsView: React.FC<{ permissions: any }> = ({ permissions }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | undefined>(undefined);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<string | null>(null);
  const [cancelConfirmationId, setCancelConfirmationId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [viewingAppointment, setViewingAppointment] = useState<Appointment | null>(null);
  
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const refreshData = () => {
    setAppointments(db.getAppointments());
    setPatients(db.getPatients());
    setDoctors(db.getDoctors());
  };

  useEffect(() => {
    refreshData();
  }, [showForm]);

  const getPatientName = (id: string) => patients.find(p => p.id === id)?.name || 'Unknown Patient';
  const getDoctorName = (id: string) => doctors.find(d => d.id === id)?.name || 'Unknown Doctor';

  const handleAddNew = () => {
    setEditingAppointment(undefined);
    setShowForm(true);
  };

  const handleEdit = (apt: Appointment) => {
    setEditingAppointment(apt);
    setShowForm(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirmationId(id);
  };

  const handleCancelClick = (id: string) => {
    setCancelConfirmationId(id);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmationId) {
      db.deleteAppointment(deleteConfirmationId);
      refreshData();
      setDeleteConfirmationId(null);
      if (viewingAppointment?.id === deleteConfirmationId) {
        setViewingAppointment(null);
      }
    }
  };

  const handleConfirmCancel = () => {
    if (cancelConfirmationId) {
      const apt = appointments.find(a => a.id === cancelConfirmationId);
      if (apt) {
        db.updateAppointment({ ...apt, status: AppointmentStatus.Cancelled });
        refreshData();
        // Update viewing appointment if it's the one being cancelled to reflect status change
        if (viewingAppointment?.id === cancelConfirmationId) {
           setViewingAppointment({ ...apt, status: AppointmentStatus.Cancelled });
        }
      }
      setCancelConfirmationId(null);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingAppointment(undefined);
  };

  const handleView = (apt: Appointment) => {
    setViewingAppointment(apt);
  };

  const closeView = () => {
    setViewingAppointment(null);
  };

  if (!permissions.view_list) {
    return <div className="p-8 text-center text-slate-500">You do not have permission to view appointments.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Appointment Management</h1>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* View Toggle */}
          {!showForm && permissions.view_calendar && (
             <div className="bg-white border border-slate-200 rounded-lg p-1 flex">
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-slate-100 text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  title="List View"
                >
                  <List size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('calendar')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'calendar' ? 'bg-slate-100 text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  title="Calendar View"
                >
                  <Calendar size={20} />
                </button>
              </div>
          )}

          {!showForm && permissions.create && (
            <button 
              onClick={handleAddNew}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">New Appointment</span>
            </button>
          )}
        </div>
      </div>

      {showForm ? (
        <AppointmentScheduling 
          onSuccess={handleCloseForm} 
          onCancel={handleCloseForm} 
          appointmentToEdit={editingAppointment}
        />
      ) : (
        viewMode === 'list' ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Doctor</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">#{apt.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                        {getPatientName(apt.patientId)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {getDoctorName(apt.doctorId)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <span className="bg-slate-100 px-2 py-1 rounded text-xs">{apt.date}</span>
                          <span className="text-slate-400">at</span>
                          <span className="bg-slate-100 px-2 py-1 rounded text-xs">{apt.time}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                          apt.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => handleView(apt)}
                            className="flex items-center gap-1 text-slate-500 hover:text-slate-700 font-medium transition-colors"
                            title="View Details"
                          >
                            <Eye size={16} />
                            <span className="hidden sm:inline">View</span>
                          </button>
                          {permissions.edit && (
                            <button 
                              onClick={() => handleEdit(apt)}
                              className="flex items-center gap-1 text-primary-600 hover:text-primary-800 font-medium transition-colors"
                              title="Edit Appointment"
                            >
                              <Pencil size={16} />
                              <span className="hidden sm:inline">Edit</span>
                            </button>
                          )}
                          {apt.status === AppointmentStatus.Scheduled && permissions.cancel && (
                            <button 
                              onClick={() => handleCancelClick(apt.id)}
                              className="flex items-center gap-1 text-amber-500 hover:text-amber-700 font-medium transition-colors"
                              title="Cancel Appointment"
                            >
                              <Ban size={16} />
                              <span className="hidden sm:inline">Cancel</span>
                            </button>
                          )}
                          {permissions.delete && (
                            <button 
                              onClick={() => handleDeleteClick(apt.id)}
                              className="flex items-center gap-1 text-red-500 hover:text-red-700 font-medium transition-colors"
                              title="Delete Appointment"
                            >
                              <Trash2 size={16} />
                              <span className="hidden sm:inline">Delete</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                        No appointments scheduled.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <AppointmentCalendar 
            appointments={appointments}
            patients={patients}
            doctors={doctors}
            onView={handleView}
          />
        )
      )}

      {/* View Details Modal */}
      {viewingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-0 border border-slate-100 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Appointment Details</h3>
              <button onClick={closeView} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Date</p>
                    <p className="text-slate-800 font-medium">{viewingAppointment.date}</p>
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Time</p>
                    <p className="text-slate-800 font-medium">{viewingAppointment.time}</p>
                 </div>
              </div>
              <div>
                 <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Patient</p>
                 <p className="text-slate-800 font-medium text-lg">{getPatientName(viewingAppointment.patientId)}</p>
              </div>
              <div>
                 <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Doctor</p>
                 <p className="text-slate-800 font-medium">{getDoctorName(viewingAppointment.doctorId)}</p>
              </div>
              <div>
                 <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Status</p>
                 <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
                    viewingAppointment.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                    viewingAppointment.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {viewingAppointment.status}
                  </span>
              </div>
               {viewingAppointment.notes && (
                <div>
                   <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Notes</p>
                   <p className="text-slate-600 text-sm bg-slate-50 p-3 rounded-lg mt-1 border border-slate-100">{viewingAppointment.notes}</p>
                </div>
               )}
            </div>
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center">
               {permissions.delete && (
                 <button
                    onClick={() => {
                        handleDeleteClick(viewingAppointment.id);
                    }}
                    className="px-4 py-2 text-red-600 bg-white border border-red-200 hover:bg-red-50 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
               )}
               <div className="flex space-x-3 ml-auto">
                 {viewingAppointment.status === AppointmentStatus.Scheduled && permissions.cancel && (
                    <button
                      onClick={() => handleCancelClick(viewingAppointment.id)}
                      className="px-4 py-2 text-amber-600 bg-white border border-amber-200 hover:bg-amber-50 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Ban size={16} />
                      <span>Cancel</span>
                    </button>
                 )}
                 {permissions.edit && (
                   <button
                      onClick={() => {
                          handleEdit(viewingAppointment);
                          closeView();
                      }}
                      className="px-4 py-2 text-primary-600 bg-white border border-primary-200 hover:bg-primary-50 rounded-lg font-medium transition-colors"
                    >
                      Edit
                    </button>
                 )}
                 <button
                  onClick={closeView}
                  className="px-4 py-2 text-white bg-primary-600 hover:bg-primary-700 rounded-lg font-medium shadow-sm transition-colors"
                >
                  Close
                </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmationId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-slate-100">
            <div className="flex items-center space-x-4 mb-4 text-red-600">
              <div className="p-3 bg-red-50 rounded-full">
                <AlertTriangle size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Delete Appointment</h3>
            </div>
            <p className="text-slate-600 mb-6">
              Are you sure you want to delete this appointment? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setDeleteConfirmationId(null)}
                className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg font-medium shadow-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {cancelConfirmationId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-slate-100">
            <div className="flex items-center space-x-4 mb-4 text-amber-600">
              <div className="p-3 bg-amber-50 rounded-full">
                <Ban size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Cancel Appointment</h3>
            </div>
            <p className="text-slate-600 mb-6">
              Are you sure you want to cancel this appointment? The status will be updated to 'Cancelled'.
            </p>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setCancelConfirmationId(null)}
                className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handleConfirmCancel}
                className="px-4 py-2 text-white bg-amber-600 hover:bg-amber-700 rounded-lg font-medium shadow-sm transition-colors"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<SystemUser | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    setRoles(db.getRoles());
    // In a real app, this would be a subscription or polling
    const updateNotifications = () => {
      setUnreadNotifications(db.getNotifications().filter(n => !n.isRead).length);
    };
    updateNotifications();
    const interval = setInterval(updateNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (user: SystemUser) => {
    setCurrentUser(user);
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const getUserRole = (roleId: string) => {
    return roles.find(r => r.id === roleId)?.name || 'User';
  };

  const getPagePermissions = (pageId: string) => {
    if (!currentUser) return {};
    const role = roles.find(r => r.id === currentUser.roleId);
    if (!role) return {};
    const perm = role.permissions.find(p => p.pageId === pageId);
    return perm ? perm.tabs : {};
  };

  const hasPageAccess = (pageId: string) => {
     if (!currentUser) return false;
     const role = roles.find(r => r.id === currentUser.roleId);
     if (!role) return false;
     const perm = role.permissions.find(p => p.pageId === pageId);
     return perm ? perm.access : false;
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Layout Helpers
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => {
    // Check permission
    if (!hasPageAccess(view)) return null;

    return (
      <button
        onClick={() => {
          setCurrentView(view);
          setIsMobileMenuOpen(false);
        }}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
          currentView === view 
            ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-600' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
        }`}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <div className="flex items-center space-x-2 text-primary-600">
              <Activity size={28} />
              <span className="text-xl font-bold tracking-tight text-slate-800">Shifa<span className="text-primary-600">HMS</span></span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            <NavItem view="DASHBOARD" icon={LayoutDashboard} label="Dashboard" />
            <NavItem view="PATIENTS" icon={Users} label="Patients" />
            <NavItem view="DOCTORS" icon={Stethoscope} label="Doctors" />
            <NavItem view="APPOINTMENTS" icon={Calendar} label="Appointments" />
            <NavItem view="BILLING" icon={CreditCard} label="Billing" />
            <NavItem view="HRM" icon={Briefcase} label="HRM" />
            <NavItem view="MANAGEMENT" icon={Settings} label="Management" />
            <NavItem view="SETTINGS" icon={Settings} label="Settings" />
          </nav>

          <div className="p-4 border-t border-slate-100">
             <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
              >
                <LogOut size={20} />
                <span className="font-medium">Sign Out</span>
              </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8">
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-slate-500">
            <Menu size={24} />
          </button>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-lg w-96">
            <Search size={18} className="text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search patients, doctors..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
            />
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setCurrentView('NOTIFICATIONS')}
              className={`relative p-2 transition-colors ${currentView === 'NOTIFICATIONS' ? 'text-primary-600 bg-primary-50 rounded-lg' : 'text-slate-400 hover:text-slate-600'}`}
              title="Notifications"
            >
              <Bell size={20} />
              {unreadNotifications > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{currentUser.fullName}</p>
                <p className="text-xs text-slate-500">{getUserRole(currentUser.roleId)}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold border border-slate-300">
                {currentUser.fullName.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {currentView === 'DASHBOARD' && <DashboardView />}
          {currentView === 'PATIENTS' && <PatientsView permissions={getPagePermissions('PATIENTS')} />}
          {currentView === 'DOCTORS' && <DoctorsView permissions={getPagePermissions('DOCTORS')} />}
          {currentView === 'APPOINTMENTS' && <AppointmentsView permissions={getPagePermissions('APPOINTMENTS')} />}
          {currentView === 'BILLING' && <FinanceBilling permissions={getPagePermissions('BILLING')} />}
          {currentView === 'HRM' && <HRM permissions={getPagePermissions('HRM')} />}
          {currentView === 'MANAGEMENT' && <SystemManagement permissions={getPagePermissions('MANAGEMENT')} />}
          {currentView === 'SETTINGS' && <SettingsView permissions={getPagePermissions('SETTINGS')} currentUser={currentUser} />}
          {currentView === 'NOTIFICATIONS' && <NotificationsView />}
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden glass"
        />
      )}
    </div>
  );
};

export default App;
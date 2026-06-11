import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Appointment, Patient, Doctor } from '../types';

interface AppointmentCalendarProps {
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  onView: (apt: Appointment) => void;
}

const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({ appointments, patients, doctors, onView }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  // Create empty slots for days before the 1st
  const blanks = Array(firstDay).fill(null);
  
  // Create array of days
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getAppointmentsForDay = (day: number) => {
    const dateStr = `${year}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => apt.date === dateStr);
  };

  const getPatientName = (id: string) => patients.find(p => p.id === id)?.name || 'Unknown';
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <CalendarIcon size={20} className="text-primary-600" />
                {monthName} {year}
            </h2>
            <div className="flex space-x-2">
                <button onClick={prevMonth} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                    <ChevronLeft size={20} className="text-slate-600" />
                </button>
                <button onClick={nextMonth} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                    <ChevronRight size={20} className="text-slate-600" />
                </button>
            </div>
        </div>

        {/* Grid Header */}
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-2 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {day}
                </div>
            ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 auto-rows-fr bg-slate-200 gap-px border-b border-slate-200">
            {blanks.map((_, i) => (
                <div key={`blank-${i}`} className="bg-slate-50 min-h-[120px]"></div>
            ))}
            
            {days.map(day => {
                const dayAppointments = getAppointmentsForDay(day);
                const isToday = new Date().toDateString() === new Date(year, currentDate.getMonth(), day).toDateString();
                
                return (
                    <div key={day} className={`bg-white min-h-[120px] p-2 hover:bg-slate-50 transition-colors group relative ${isToday ? 'bg-blue-50/30' : ''}`}>
                        <div className={`text-sm font-medium mb-1 flex justify-between items-start ${isToday ? 'text-primary-600' : 'text-slate-700'}`}>
                            <span>{isToday ? <span className="bg-primary-100 px-2 py-0.5 rounded-full">{day}</span> : day}</span>
                            {dayAppointments.length > 0 && <span className="text-[10px] text-slate-400 font-normal">{dayAppointments.length} apts</span>}
                        </div>
                        
                        <div className="space-y-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                            {dayAppointments.map(apt => (
                                <div 
                                    key={apt.id}
                                    onClick={() => onView(apt)}
                                    className={`text-xs p-1.5 rounded border cursor-pointer transition-shadow hover:shadow-sm truncate
                                        ${apt.status === 'Completed' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 
                                          apt.status === 'Cancelled' ? 'bg-red-50 border-red-100 text-red-700' : 
                                          'bg-primary-50 border-primary-100 text-primary-700'}`}
                                    title={`${apt.time} - ${getPatientName(apt.patientId)}`}
                                >
                                    <div className="flex items-center gap-1 font-semibold">
                                        <Clock size={10} />
                                        <span>{apt.time}</span>
                                    </div>
                                    <div className="truncate">{getPatientName(apt.patientId)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  );
};

export default AppointmentCalendar;
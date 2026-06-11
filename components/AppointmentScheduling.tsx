import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { db } from '../services/mockDatabase';
import { Patient, Doctor, Appointment } from '../types';

interface AppointmentSchedulingProps {
  onSuccess: () => void;
  onCancel: () => void;
  appointmentToEdit?: Appointment;
}

const AppointmentScheduling: React.FC<AppointmentSchedulingProps> = ({ onSuccess, onCancel, appointmentToEdit }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  
  const [formData, setFormData] = useState({
    patientId: appointmentToEdit?.patientId || '',
    doctorId: appointmentToEdit?.doctorId || '',
    date: appointmentToEdit?.date || '',
    time: appointmentToEdit?.time || '',
    notes: appointmentToEdit?.notes || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setPatients(db.getPatients());
    setDoctors(db.getDoctors());
  }, []);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.patientId) newErrors.patientId = "Please select a patient";
    if (!formData.doctorId) newErrors.doctorId = "Please select a doctor";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      if (appointmentToEdit) {
        // Update existing appointment
        db.updateAppointment({
          ...appointmentToEdit,
          patientId: formData.patientId,
          doctorId: formData.doctorId,
          date: formData.date,
          time: formData.time,
          notes: formData.notes
        });
      } else {
        // Create new appointment
        db.addAppointment({
          patientId: formData.patientId,
          doctorId: formData.doctorId,
          date: formData.date,
          time: formData.time,
          notes: formData.notes
        });
      }
      setIsSubmitting(false);
      onSuccess();
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const isEditing = !!appointmentToEdit;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{isEditing ? 'Edit Appointment' : 'Schedule Appointment'}</h2>
          <p className="text-sm text-slate-500">{isEditing ? 'Update appointment details.' : 'Book a new appointment for a patient.'}</p>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Patient Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Patient</label>
            <select
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white transition-all ${errors.patientId ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
            >
              <option value="">-- Select Patient --</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} (ID: {p.id})</option>
              ))}
            </select>
            {errors.patientId && <p className="mt-1 text-xs text-red-500">{errors.patientId}</p>}
          </div>

          {/* Doctor Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Doctor</label>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white transition-all ${errors.doctorId ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
            >
              <option value="">-- Select Doctor --</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>
              ))}
            </select>
            {errors.doctorId && <p className="mt-1 text-xs text-red-500">{errors.doctorId}</p>}
          </div>

          {/* Date Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
            <div className="relative">
                <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all ${errors.date ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                />
            </div>
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          {/* Time Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
             <div className="relative">
                <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all ${errors.time ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                />
            </div>
            {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
          </div>
        </div>

        {/* Notes Field */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
            placeholder="Additional notes about the appointment..."
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center space-x-2 px-6 py-2 rounded-lg text-white bg-primary-600 hover:bg-primary-700 font-medium shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span>{isEditing ? 'Updating...' : 'Scheduling...'}</span>
            ) : (
              <>
                <Save size={18} />
                <span>{isEditing ? 'Update Appointment' : 'Save Appointment'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentScheduling;
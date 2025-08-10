import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createEvent } from '../redux/eventsSlice.js';
import { ChevronRight, ChevronLeft, Check, ClipboardCheck } from 'lucide-react';

const EventWizard = ({ onBackClick }) => {
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    event_type: 'Deviation',
    description: '',
    initiator: '',
    department: '',
    severity: 'Medium',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handlePrev = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createEvent(formData));
    alert('Event created successfully! Returning to list.');
    onBackClick();
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <ClipboardCheck className="w-8 h-8 mr-3 text-indigo-600" />
        <h1 className="text-2xl font-bold text-slate-800">New QMS Event Wizard</h1>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Definition */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-lg font-semibold text-slate-800">1. Event Definition</h3>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-600 mb-1">Event Title *</label>
              <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md" />
            </div>
            <div>
              <label htmlFor="event_type" className="block text-sm font-medium text-slate-600 mb-1">Event Type *</label>
              <select id="event_type" name="event_type" value={formData.event_type} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white">
                <option value="Deviation">Deviation</option>
                <option value="CAPA">CAPA</option>
                <option value="Change Control">Change Control</option>
                <option value="Audit">Audit</option>
              </select>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-600 mb-1">Event Description / Scope *</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} required rows="4" className="w-full p-2 border border-slate-300 rounded-md"></textarea>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-lg font-semibold text-slate-800">2. Assignment & Classification</h3>
            <div>
              <label htmlFor="initiator" className="block text-sm font-medium text-slate-600 mb-1">Initiator / Responsible Person *</label>
              <input type="text" id="initiator" name="initiator" value={formData.initiator} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md" />
            </div>
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-slate-600 mb-1">Department / Area *</label>
              <input type="text" id="department" name="department" value={formData.department} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md" />
            </div>
            <div>
              <label htmlFor="severity" className="block text-sm font-medium text-slate-600 mb-1">Severity *</label>
              <select id="severity" name="severity" value={formData.severity} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">3. Review & Log</h3>
            <div className="space-y-2 text-sm bg-slate-50 p-4 rounded-md">
              <p><strong>Title:</strong> {formData.title}</p>
              <p><strong>Type:</strong> {formData.event_type}</p>
              <p><strong>Description:</strong> {formData.description}</p>
              <p><strong>Initiator:</strong> {formData.initiator}</p>
              <p><strong>Department:</strong> {formData.department}</p>
              <p><strong>Severity:</strong> {formData.severity}</p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-200 flex justify-between items-center">
          <button type="button" onClick={onBackClick} className="px-4 py-2 bg-slate-200 text-slate-800 font-medium text-sm rounded-md hover:bg-slate-300">
            Cancel
          </button>
          <div className="flex items-center space-x-2">
            {step > 1 && (
              <button type="button" onClick={handlePrev} className="inline-flex items-center px-4 py-2 bg-white border border-slate-300 text-sm font-medium rounded-md hover:bg-slate-100">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </button>
            )}
            {step < 3 && (
              <button type="button" onClick={handleNext} className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            )}
            {step === 3 && (
              <button type="submit" className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700">
                <Check className="w-4 h-4 mr-1" />
                Log New Event
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default EventWizard;
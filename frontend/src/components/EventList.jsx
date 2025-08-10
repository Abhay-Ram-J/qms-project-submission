// src/components/EventList.jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents } from '../redux/eventsSlice.js'; // The .js extension is added here
import { PlusCircle } from 'lucide-react';

const EventList = ({ onNewEventClick }) => {
  const dispatch = useDispatch();
  const events = useSelector((state) => state.events.items);
  const status = useSelector((state) => state.events.status);
  const error = useSelector((state) => state.events.error);

  useEffect(() => {
    // We only fetch if the status is 'idle' to prevent re-fetching on every render
    if (status === 'idle') {
      dispatch(fetchEvents());
    }
  }, [status, dispatch]);

  let content;

  if (status === 'loading') {
    content = <tr><td colSpan="7" className="text-center p-8 text-slate-400">Loading events...</td></tr>;
  } else if (status === 'succeeded') {
    if (events.length === 0) {
      content = <tr><td colSpan="7" className="text-center p-8 text-slate-400">No events found. Click "New Event" to create one.</td></tr>;
    } else {
      content = events.map((event) => (
        <tr key={event.id} className="border-b border-slate-100 hover:bg-slate-50">
          <td className="p-3 font-medium text-indigo-600">{event.event_id}</td>
          <td className="p-3">{event.title}</td>
          <td className="p-3">{event.event_type}</td>
          <td className="p-3"><span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">{event.status}</span></td>
          <td className={`p-3 font-medium ${event.severity === 'High' ? 'text-red-600' : 'text-slate-600'}`}>{event.severity}</td>
          <td className="p-3">{event.initiator}</td>
          <td className="p-3">{event.due_date}</td>
        </tr>
      ));
    }
  } else if (status === 'failed') {
    content = <tr><td colSpan="7" className="text-center p-8 text-red-500">Error: {error}</td></tr>;
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">QMS Events</h1>
        <button
          onClick={onNewEventClick}
          className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-medium text-sm rounded-md hover:bg-indigo-700"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          New Event
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-3 text-left font-semibold text-slate-600">Event ID</th>
              <th className="p-3 text-left font-semibold text-slate-600">Title</th>
              <th className="p-3 text-left font-semibold text-slate-600">Type</th>
              <th className="p-3 text-left font-semibold text-slate-600">Status</th>
              <th className="p-3 text-left font-semibold text-slate-600">Severity</th>
              <th className="p-3 text-left font-semibold text-slate-600">Initiator</th>
              <th className="p-3 text-left font-semibold text-slate-600">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {content}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EventList;
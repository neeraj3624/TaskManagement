import React, { useState } from 'react';
import api from '../services/api';

export default function TaskItem({ task, onUpdated, onDeleted }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description || '');
  const [status, setStatus] = useState(task.status);

  const save = async () => {
    try {
      await api.put(`/tasks/${task._id}`, { title, description: desc, status });
      setEditing(false);
      onUpdated && onUpdated();
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const remove = async () => {
    if (!confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      onDeleted && onDeleted();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="bg-white p-3 rounded shadow mb-3">
      {editing ? (
        <>
          <input value={title} onChange={e => setTitle(e.target.value)} className="p-2 border rounded w-full" />
          <textarea value={desc} onChange={e => setDesc(e.target.value)} className="mt-2 p-2 border rounded w-full" />
          <div className="flex items-center gap-2 mt-2">
            <select value={status} onChange={e => setStatus(e.target.value)} className="p-2 border rounded">
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <button onClick={save} className="bg-green-600 text-white px-3 rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-3">Cancel</button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between">
            <h3 className={`text-lg ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
            <div className="flex gap-2">
              <button onClick={() => setEditing(true)} className="text-sm underline">Edit</button>
              <button onClick={remove} className="text-sm text-red-600">Delete</button>
            </div>
          </div>
          {task.description && <p className="text-sm text-gray-700 mt-1">{task.description}</p>}
          <div className="text-xs text-gray-500 mt-2">Status: {task.status}</div>
        </>
      )}
    </div>
  );
}

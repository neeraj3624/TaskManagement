import React from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

export default function TaskForm({ onCreated }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post('/tasks', data);
      reset();
      onCreated && onCreated();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating task');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-4 rounded shadow mb-4">
      <div className="flex gap-2">
        <input {...register('title')} placeholder="Task title" className="flex-1 p-2 border rounded" />
        <select {...register('status')} className="p-2 border rounded">
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-3 rounded">Add</button>
      </div>
      <textarea {...register('description')} placeholder="Optional description" className="mt-2 p-2 border rounded w-full" />
    </form>
  );
}

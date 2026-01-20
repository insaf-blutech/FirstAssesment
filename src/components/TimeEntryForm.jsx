import { useState, useEffect } from 'react';
import { createTimeEntry, updateTimeEntry } from '../services/api';

const TimeEntryForm = ({ selectedTask, editingEntry, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    taskId: '',
    comment: '',
    start: '',
    end: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (editingEntry) {
      setFormData({
        taskId: editingEntry.taskId || '',
        comment: editingEntry.comment || '',
        start: editingEntry.start ? formatDateTimeLocal(editingEntry.start) : '',
        end: editingEntry.end ? formatDateTimeLocal(editingEntry.end) : ''
      });
    } else if (selectedTask) {
      setFormData(prev => ({
        ...prev,
        taskId: selectedTask.id
      }));
    }
  }, [editingEntry, selectedTask]);

  const formatDateTimeLocal = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const offset = date.getTimezoneOffset() * 60000;
    const localDate = new Date(date.getTime() - offset);
    return localDate.toISOString().slice(0, 16);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
    setSuccess(null);
  };

  const validateForm = () => {
    if (!formData.taskId) {
      setError('Task ID is required');
      return false;
    }
    if (!formData.comment.trim()) {
      setError('Comment is required');
      return false;
    }
    if (!formData.start) {
      setError('Start time is required');
      return false;
    }
    if (!formData.end) {
      setError('End time is required');
      return false;
    }

    const startDate = new Date(formData.start);
    const endDate = new Date(formData.end);

    if (endDate <= startDate) {
      setError('End time must be after start time');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        taskId: parseInt(formData.taskId),
        comment: formData.comment.trim(),
        start: new Date(formData.start).toISOString(),
        end: new Date(formData.end).toISOString()
      };

      let result;
      if (editingEntry) {
        result = await updateTimeEntry(editingEntry.id, payload);
        setSuccess(`Time entry updated successfully! (ID: ${result.id})`);
      } else {
        result = await createTimeEntry(payload);
        setSuccess(`Time entry created successfully! (ID: ${result.id})`);
      }

      setTimeout(() => {
        if (onSuccess) {
          onSuccess(result);
        }
        if (!editingEntry) {
          resetForm();
        }
      }, 1500);

    } catch (err) {
      if (err.response?.status === 404) {
        setError('Time entry not found (404)');
      } else if (err.response?.status === 400) {
        setError(err.response?.data?.error || 'Invalid input data (400)');
      } else {
        setError(err.response?.data?.error || 'Failed to save time entry');
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      taskId: selectedTask?.id || '',
      comment: '',
      start: '',
      end: ''
    });
    setError(null);
    setSuccess(null);
  };

  const handleCancel = () => {
    resetForm();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">
        {editingEntry ? 'Update Time Entry' : 'Create New Time Entry'}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-800">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded text-green-800">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="taskId" className="block text-sm font-medium text-gray-700 mb-1">
            Task ID *
          </label>
          <input
            type="number"
            id="taskId"
            name="taskId"
            value={formData.taskId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">
            Comment *
          </label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="start" className="block text-sm font-medium text-gray-700 mb-1">
            Start Time (ISO 8601) *
          </label>
          <input
            type="datetime-local"
            id="start"
            name="start"
            value={formData.start}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="end" className="block text-sm font-medium text-gray-700 mb-1">
            End Time (ISO 8601) *
          </label>
          <input
            type="datetime-local"
            id="end"
            name="end"
            value={formData.end}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : (editingEntry ? 'Update Entry' : 'Create Entry')}
          </button>

          {editingEntry && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          )}

          {!editingEntry && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Reset
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TimeEntryForm;

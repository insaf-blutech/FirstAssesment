import { useState } from 'react';
import HierarchyTree from './components/HierarchyTree';
import TimeEntriesList from './components/TimeEntriesList';
import TimeEntryForm from './components/TimeEntryForm';

function App() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingEntry, setEditingEntry] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskSelect = (task) => {
    setSelectedTask(task);
    setEditingEntry(null);
  };

  const handleEditEntry = (entry) => {
    setEditingEntry(entry);
    setSelectedTask(null);
  };

  const handleFormSuccess = () => {
    setRefreshKey(prev => prev + 1);
    setEditingEntry(null);
  };

  const handleCancelEdit = () => {
    setEditingEntry(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Time Tracker</h1>
          <p className="text-sm text-gray-600 mt-1">Manage clients, projects, tasks, and time entries</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <HierarchyTree onTaskSelect={handleTaskSelect} />
            </div>

            {selectedTask && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-900">Selected Task:</p>
                <p className="text-blue-700">{selectedTask.name}</p>
                <p className="text-xs text-blue-600">ID: {selectedTask.id}</p>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="mt-2 text-xs text-blue-600 hover:text-blue-800 underline"
                >
                  Clear selection
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <TimeEntryForm
                selectedTask={selectedTask}
                editingEntry={editingEntry}
                onSuccess={handleFormSuccess}
                onCancel={handleCancelEdit}
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <TimeEntriesList
                key={refreshKey}
                onEditEntry={handleEditEntry}
                selectedTaskId={selectedTask?.id}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-gray-500 text-center">
            API Rate Limit: 15 requests per 60 seconds
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

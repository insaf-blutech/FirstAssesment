import { useState, useEffect } from 'react';
import { getClients, getClientProjects, getProjectTasks } from '../services/api';

const HierarchyTree = ({ onTaskSelect }) => {
  const [clients, setClients] = useState([]);
  const [expandedClients, setExpandedClients] = useState({});
  const [expandedProjects, setExpandedProjects] = useState({});
  const [projectsByClient, setProjectsByClient] = useState({});
  const [tasksByProject, setTasksByProject] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getClients({ limit: 100 });
      setClients(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  const toggleClient = async (clientId) => {
    const isExpanded = expandedClients[clientId];

    if (!isExpanded && !projectsByClient[clientId]) {
      try {
        const data = await getClientProjects(clientId, { limit: 100 });
        setProjectsByClient(prev => ({
          ...prev,
          [clientId]: Array.isArray(data) ? data : []
        }));
      } catch (err) {
        setError(err.response?.data?.error || `Failed to load projects for client ${clientId}`);
        return;
      }
    }

    setExpandedClients(prev => ({
      ...prev,
      [clientId]: !isExpanded
    }));
  };

  const toggleProject = async (projectId) => {
    const isExpanded = expandedProjects[projectId];

    if (!isExpanded && !tasksByProject[projectId]) {
      try {
        const data = await getProjectTasks(projectId, { limit: 100 });
        setTasksByProject(prev => ({
          ...prev,
          [projectId]: Array.isArray(data) ? data : []
        }));
      } catch (err) {
        setError(err.response?.data?.error || `Failed to load tasks for project ${projectId}`);
        return;
      }
    }

    setExpandedProjects(prev => ({
      ...prev,
      [projectId]: !isExpanded
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-600">Loading clients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-800">{error}</p>
        <button
          onClick={loadClients}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Clients & Projects</h2>
        <button
          onClick={loadClients}
          className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded"
        >
          Refresh
        </button>
      </div>

      {clients.length === 0 ? (
        <p className="text-gray-500 italic">No clients found</p>
      ) : (
        <div className="space-y-1">
          {clients.map(client => (
            <div key={client.id} className="border border-gray-200 rounded-lg">
              <div
                className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
                onClick={() => toggleClient(client.id)}
              >
                <span className="mr-2 text-gray-500">
                  {expandedClients[client.id] ? '▼' : '▶'}
                </span>
                <span className="font-medium text-blue-700">
                  {client.name}
                </span>
                <span className="ml-2 text-xs text-gray-500">
                  (ID: {client.id})
                </span>
              </div>

              {expandedClients[client.id] && (
                <div className="pl-8 pb-2 pr-2">
                  {projectsByClient[client.id]?.length === 0 ? (
                    <p className="text-sm text-gray-500 italic py-2">No projects</p>
                  ) : (
                    projectsByClient[client.id]?.map(project => (
                      <div key={project.id} className="mb-2 border-l-2 border-blue-200">
                        <div
                          className="flex items-center p-2 hover:bg-gray-50 cursor-pointer"
                          onClick={() => toggleProject(project.id)}
                        >
                          <span className="mr-2 text-gray-500">
                            {expandedProjects[project.id] ? '▼' : '▶'}
                          </span>
                          <span className="font-medium text-green-700">
                            {project.name}
                          </span>
                          <span className="ml-2 text-xs text-gray-500">
                            (ID: {project.id})
                          </span>
                        </div>

                        {expandedProjects[project.id] && (
                          <div className="pl-8 pb-1">
                            {tasksByProject[project.id]?.length === 0 ? (
                              <p className="text-sm text-gray-500 italic py-2">No tasks</p>
                            ) : (
                              tasksByProject[project.id]?.map(task => (
                                <div
                                  key={task.id}
                                  className="p-2 mb-1 hover:bg-blue-50 cursor-pointer rounded border-l-2 border-green-200"
                                  onClick={() => onTaskSelect && onTaskSelect(task)}
                                >
                                  <span className="text-purple-700">{task.name}</span>
                                  <span className="ml-2 text-xs text-gray-500">
                                    (ID: {task.id})
                                  </span>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HierarchyTree;

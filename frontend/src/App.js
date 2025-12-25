import { useState } from "react";
import { login, getProjects, getTasks } from "./api";
import "./App.css";

function App() {
  const [token, setToken] = useState(null);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // LOGIN
  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await login();
      localStorage.setItem("token", res.token);
      setToken(res.token);
      alert("Login successful! 🎉");
      console.log("TOKEN:", res.token);
    } catch (error) {
      alert("Login failed. Please try again.");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  // LOAD PROJECTS
  const loadProjects = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const data = await getProjects(token);
      setProjects(data);
      console.log("PROJECTS:", data);
    } catch (error) {
      alert("Failed to load projects. Please check your connection.");
      console.error("Load projects error:", error);
    } finally {
      setLoading(false);
    }
  };

  // LOAD TASKS
  const loadTasks = async (projectId) => {
    if (!token) return;

    try {
      setLoading(true);
      setSelectedProject(projectId);
      const data = await getTasks(token, projectId);
      setTasks(data);
      console.log("TASKS:", data);
    } catch (error) {
      alert("Failed to load tasks. Please try again.");
      console.error("Load tasks error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'completed';
      case 'pending':
        return 'pending';
      case 'in progress':
      case 'in-progress':
        return 'in-progress';
      default:
        return '';
    }
  };

  return (
    <div className="App">
      <div className="app-container">
        <header className="header">
          <h1>Multi-Tenant SaaS</h1>
          <p>Manage your projects and tasks with ease</p>
        </header>

        <section className="auth-section">
          <h2>Authentication</h2>
          <button
            className="btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "🔐 Login"}
          </button>
          {token && (
            <p style={{ textAlign: 'center', marginTop: '15px', color: '#28a745' }}>
              ✅ Successfully authenticated
            </p>
          )}
        </section>

        <section className="section">
          <h3>📁 Projects</h3>
          <button
            className="btn"
            onClick={loadProjects}
            disabled={!token || loading}
            style={{ marginBottom: '20px' }}
          >
            {loading ? "Loading..." : "📂 Load Projects"}
          </button>

          {projects.length > 0 ? (
            <div className="projects-list">
              {projects.map((project) => (
                <div
                  key={project._id}
                  className="project-card"
                  onClick={() => loadTasks(project._id)}
                >
                  <h4>{project.name}</h4>
                  <p>Click to view tasks</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h4>No projects loaded</h4>
              <p>Click "Load Projects" to fetch your projects</p>
            </div>
          )}
        </section>

        <section className="section">
          <h3>📋 Tasks</h3>
          {selectedProject ? (
            tasks.length > 0 ? (
              <div className="tasks-list">
                {tasks.map((task) => (
                  <div key={task._id} className="task-item">
                    <span className="task-title">{task.title}</span>
                    <span className={`task-status ${getStatusClass(task.status)}`}>
                      {task.status || 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h4>No tasks found</h4>
                <p>This project doesn't have any tasks yet</p>
              </div>
            )
          ) : (
            <div className="empty-state">
              <h4>Select a project</h4>
              <p>Click on a project above to view its tasks</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;

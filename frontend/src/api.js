const API_URL = "http://localhost:5000";

// LOGIN
export async function login() {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "tenant@admin.com",
      password: "admin123"
    })
  });
  return res.json();
}

// GET PROJECTS
export async function getProjects(token) {
  const res = await fetch(`${API_URL}/projects`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

// GET TASKS
export async function getTasks(token, projectId) {
  const res = await fetch(`${API_URL}/tasks/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

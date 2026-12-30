
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const projectService = {
  async getProjects() {
    const response = await fetch(`${API_URL}/projects`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load projects.");
    }

    return data;
  },
};

export default projectService;


import api from "../../services/api";

const adminService = {
  // =========================
  // AUTH
  // =========================
  login: (payload) =>
    api.post("/auth/login", payload),

  me: () =>
    api.get("/auth/me"),

  changePassword: (payload) =>
    api.patch("/auth/change-password", payload),

  // =========================
  // DASHBOARD
  // =========================
  dashboardStats: () =>
    api.get("/contact/admin/stats"),

  // =========================
  // SUBMISSIONS
  // =========================
  getSubmissions: (params = {}) =>
    api.get("/contact/admin", { params }),

  getSubmission: (id) =>
    api.get(`/contact/admin/${id}`),

  updateSubmission: (id, payload) =>
    api.patch(`/contact/admin/${id}`, payload),

  deleteSubmission: (id) =>
    api.delete(`/contact/admin/${id}`),

  // =========================
  // PROJECTS
  // =========================
  getProjects: (params = {}) =>
    api.get("/projects/admin", { params }),

  getProjectStats: () =>
    api.get("/projects/admin/stats"),

  getProject: (id) =>
    api.get(`/projects/${id}`),

  createProject: (payload) =>
    api.post("/projects", payload),

  updateProject: (id, payload) =>
    api.patch(`/projects/${id}`, payload),

  deleteProject: (id) =>
    api.delete(`/projects/${id}`),

  // =========================
  // PROJECT IMAGE UPLOAD
  // =========================
  uploadProjectImage: (file) => {
    if (!(file instanceof File)) {
      return Promise.reject(
        new Error("Please select a valid image file.")
      );
    }

    const formData = new FormData();
    formData.append("image", file, file.name);

    return api.post("/uploads/project-image", formData, {
      headers: {
        "Content-Type": undefined,
      },
    });
  },

  // =========================
  // IMPORT IMAGE URL
  // =========================
  uploadProjectImageFromUrl: (imageUrl) => {
    if (!imageUrl?.trim()) {
      return Promise.reject(
        new Error("Please enter an image URL.")
      );
    }

    return api.post("/uploads/project-image/url", {
      imageUrl: imageUrl.trim(),
    });
  },

  // =========================
  // CATEGORIES
  // =========================
  getCategories: () =>
    api.get("/categories/admin"),

  createCategory: (payload) =>
    api.post("/categories", payload),

  updateCategory: (id, payload) =>
    api.patch(`/categories/${id}`, payload),

  deleteCategory: (id) =>
    api.delete(`/categories/${id}`),

  // =========================
  // BLOG MANAGEMENT
  // =========================

  // Admin: Get all blog posts
  getBlogs: (params = {}) =>
    api.get("/blogs/admin", { params }),

  // Admin: Get single blog
  getBlog: (id) =>
    api.get(`/blogs/admin/${id}`),

  // Admin: Create blog
  createBlog: (payload) =>
    api.post("/blogs", payload),

  // Admin: Update blog
  updateBlog: (id, payload) =>
    api.patch(`/blogs/${id}`, payload),

  // Admin: Delete blog
  deleteBlog: (id) =>
    api.delete(`/blogs/${id}`),

  // Public: Get published blogs
  getPublicBlogs: (params = {}) =>
    api.get("/blogs", { params }),

  // Public: Get single published blog
  getPublicBlog: (slug) =>
    api.get(`/blogs/${slug}`),
};

export default adminService;

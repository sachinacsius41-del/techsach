import api from "../../services/api";

const adminAuthService = {
  login(credentials) {
    return api.post("/auth/login", credentials);
  },

  getMe() {
    return api.get("/auth/me");
  },

  logout() {
    return api.post("/auth/logout");
  },

  changePassword(data) {
    return api.patch("/auth/change-password", data);
  },
};

export default adminAuthService;
import api from "./api";

const userService =  {
  getAll() {
    const users =  api.get("/users");
    console.log(users);
    return users;
  },
  create(data) {
    return api.post("/users", data);
  },
  update(id, data) {
    return api.put(`/users/${id}`, data);
  },
  delete(id) {
    return api.delete(`/users/${id}`);
  },
  changeStatus(id) {
    return api.patch(`/users/${id}/status`);
  },
  login(credentials) {
    return api.post("/login", credentials);
  },
  logout() {
    return api.post("/logout");
  }
};
export default userService;
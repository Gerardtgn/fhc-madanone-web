import api from "./api";

const roleService =  {
  getAll() {
    const roles =  api.get("/roles");
    console.log(roles);
    return roles;
  },
  create(data) {
    return api.post("/roles", data);
  },
  update(id, data) {
    return api.put(`/roles/${id}`, data);
  },
  delete(id) {
    return api.delete(`/roles/${id}`);
  },
  
  getAllPermissions() {
    return api.get("/permissions");
  },

  updateRolePermissions(roleId, permissions) {
    return api.post(`/roles/${roleId}/permissions`, { permissions });
  },
};
export default roleService;
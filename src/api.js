import axios from "axios";

const API = "http://localhost:3001/users";

export const fetchUsers = () => {
  return axios.get(API);
};

export const addUser = (user) => {
  return axios.post(API, user);
};

export const deleteUser = (id) => {
  return axios.delete(`${API}/${id}`);
};

export const updateUser = (user) => {
  return axios.put(`${API}/${user.id}`, user);
};

import axios from "axios";

const API_URL = "http://localhost:3001/categories";

export const createCategorie = (data) => axios.post(API_URL, data);
export const getCategories = () => axios.get(API_URL);
export const getCategorieById = (id) => axios.get(`${API_URL}/${id}`);
export const updateCategorie = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteCategorie = (id) => axios.delete(`${API_URL}/${id}`);

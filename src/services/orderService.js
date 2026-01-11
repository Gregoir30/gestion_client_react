import axios from "axios";

const API_URL = "http://localhost:3001/orders";

// Ajouter une commande
export const createOrder = (data) => axios.post(API_URL, data);

// Récupérer toutes les commandes
export const getOrders = () => axios.get(API_URL);

// Récupérer une commande par ID
export const getOrderById = (id) => axios.get(`${API_URL}/${id}`);

// Supprimer une commande
export const deleteOrder = (id) => axios.delete(`${API_URL}/${id}`);

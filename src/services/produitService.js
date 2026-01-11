import axios from 'axios';
const API_URL = 'http://localhost:3001/produits';

export const getProduits = () => axios.get(API_URL)
  .then(response => {
    if (!response.status === 200) throw new Error('Network response error');
    return response;
  })
  .catch(error => {
    console.error('API Error:', error);
    throw error;
  });
export const createProduit = (produit) => axios.post(API_URL, produit);
export const updateProduit = (id, produit) => axios.put(`${API_URL}/${id}`, produit);
export const deleteProduit = (id) => axios.delete(`${API_URL}/${id}`);
export const getProduitById = (id) => axios.get(`${API_URL}/${id}`);
export const getProduitsByCategorie = (stock) => axios.get(`${API_URL}/categorie/${stock}`);


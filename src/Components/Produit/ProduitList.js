import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProduits, deleteProduit } from '../../services/produitService';
import { getCategories } from '../../services/categorieService';

const ProduitList = () => {
  const navigate = useNavigate();
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategorie, setSelectedCategorie] = useState("");

  const recuperProduits = async () => {
    try {
      const response = await getProduits();
      setProduits(response.data);
    } catch (error) {
      console.error("Error fetching produits:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    recuperProduits();
    fetchCategories();
  }, []);

  // Filtrer les produits selon la catégorie sélectionnée
  const filteredProduits = selectedCategorie
    ? produits.filter((p) => p.categorie_id === selectedCategorie)
    : produits;

  return (
    <div>
      <button onClick={() => navigate('/produits/add')}>
        <i className="fas fa-plus"></i> Ajouter un produit
      </button>

      <h1>Liste des produits</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>Filtrer par catégorie: </label>
        <select
          value={selectedCategorie}
          onChange={(e) => setSelectedCategorie(e.target.value)}
        >
          <option value="">Toutes les catégories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nom}
            </option>
          ))}
        </select>
        <button onClick={() => setSelectedCategorie("")} style={{ marginLeft: "10px" }}>
          Réinitialiser
        </button>
      </div>

      <table className="productList" border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Image</th>
            <th>Description</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProduits.map((produit) => (
            <tr key={produit.id}>
              <td>{produit.id}</td>
              <td>{produit.nom}</td>
              <td>
                {categories.find((c) => c.id === produit.categorie_id)?.nom || "Non défini"}
              </td>
              <td>
                {produit.image && (
                  <img
                    src={`http://localhost:8000/uploads/${produit.image}`}
                    alt={produit.nom}
                    width="120"
                  />
                )}
              </td>
              <td>{produit.description}</td>
              <td>{produit.prix} €</td>
              <td>{produit.quantite}</td>
              <td>
                <button onClick={() => navigate(`/orders/add/${produit.id}`)}>Commander</button>
                <button onClick={() => navigate(`/produits/edit/${produit.id}`)}>Éditer</button>
                <button onClick={() => navigate(`/produits/show/${produit.id}`)}>Voir</button>
                <button onClick={() => deleteProduit(produit.id).then(recuperProduits)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProduitList;

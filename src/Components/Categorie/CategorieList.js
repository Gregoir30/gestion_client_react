import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories, deleteCategorie } from "../../services/categorieService";

const CategorieList = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des catégories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      try {
        await deleteCategorie(id);
        fetchCategories();
      } catch (err) {
        console.error(err);
        setError("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div>
      <h1>Liste des catégories</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={() => navigate("/categories/add")}>Ajouter une catégorie</button>

      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.nom}</td>
              <td>{cat.description}</td>
              <td>
                <button onClick={() => navigate(`/categories/show/${cat.id}`)}>Voir</button>
                <button onClick={() => navigate(`/categories/edit/${cat.id}`)}>Modifier</button>
                <button onClick={() => handleDelete(cat.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategorieList;

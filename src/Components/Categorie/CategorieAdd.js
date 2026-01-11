import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCategorie } from "../../services/categorieService";

const CategorieAdd = () => {
  const navigate = useNavigate();

  const [categorie, setCategorie] = useState({
    id: "",
    nom: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategorie((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!categorie.id || !categorie.nom || !categorie.description) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    try {
      await createCategorie(categorie);
      setSuccess("Catégorie ajoutée avec succès !");
      setTimeout(() => navigate("/categories"), 1000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'ajout de la catégorie");
    }
  };

  return (
    <div>
      <h1>Ajouter une catégorie</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>ID</label>
        <input
          type="text"
          name="id"
          value={categorie.id}
          onChange={handleChange}
          required
        />

        <label>Nom</label>
        <input
          type="text"
          name="nom"
          value={categorie.nom}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <input
          type="text"
          name="description"
          value={categorie.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Ajouter</button>
        <button type="button" onClick={() => navigate("/categories")}>
          Annuler
        </button>
      </form>
    </div>
  );
};

export default CategorieAdd;

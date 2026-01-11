import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCategorieById, updateCategorie } from "../../services/categorieService";

const CategorieEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categorie, setCategorie] = useState({ id: "", nom: "", description: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchCategorie = async () => {
      try {
        const res = await getCategorieById(id);
        setCategorie(res.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement");
      }
    };
    fetchCategorie();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategorie((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!categorie.nom || !categorie.description) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    try {
      await updateCategorie(id, categorie);
      setSuccess("Catégorie modifiée avec succès !");
      setTimeout(() => navigate("/categories"), 1000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la modification");
    }
  };

  return (
    <div>
      <h1>Modifier la catégorie</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Nom</label>
        <input type="text" name="nom" value={categorie.nom} onChange={handleChange} required />

        <label>Description</label>
        <input type="text" name="description" value={categorie.description} onChange={handleChange} required />

        <button type="submit">Modifier</button>
        <button type="button" onClick={() => navigate("/categories")}>Annuler</button>
      </form>
    </div>
  );
};

export default CategorieEdit;

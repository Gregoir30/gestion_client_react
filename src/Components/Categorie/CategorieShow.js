import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCategorieById } from "../../services/categorieService";

const CategorieShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categorie, setCategorie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategorie = async () => {
      try {
        const res = await getCategorieById(id);
        setCategorie(res.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement de la catégorie");
      }
    };
    fetchCategorie();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!categorie) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Détails de la catégorie</h1>

      <p><strong>ID :</strong> {categorie.id}</p>
      <p><strong>Nom :</strong> {categorie.nom}</p>
      <p><strong>Description :</strong> {categorie.description}</p>

      <button onClick={() => navigate("/categories")}>Retour à la liste</button>
    </div>
  );
};

export default CategorieShow;

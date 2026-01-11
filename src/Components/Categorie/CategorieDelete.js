import React from "react";
import { useNavigate } from "react-router-dom";
import { deleteCategorie } from "../../services/categorieService";

const CategorieDelete = ({ id }) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      try {
        await deleteCategorie(id);
        alert("Catégorie supprimée avec succès !");
        navigate("/categories");
      } catch (err) {
        console.error(err);
        alert("Erreur lors de la suppression de la catégorie");
      }
    }
  };

  return (
    <button onClick={handleDelete}>
      Supprimer
    </button>
  );
};

export default CategorieDelete;

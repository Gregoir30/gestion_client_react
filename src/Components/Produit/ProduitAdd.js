import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduit } from "../../services/produitService";
import { getCategories } from "../../services/categorieService";
import { uploadImage } from "../../services/uploadService";

const ProduitAdd = () => {
  const navigate = useNavigate();

  const [produit, setProduit] = useState({
    nom: "",
    categorie_id: "",
    image: "",
    description: "",
    prix: "",
    quantite: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // charger catégories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        setCategories(res.data);
      } catch {
        setError("Impossible de charger les catégories");
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduit((prev) => ({
      ...prev,
      [name]: name === "prix" || name === "quantite" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !produit.nom ||
      !produit.categorie_id ||
      !imageFile ||
      !produit.description ||
      produit.prix <= 0 ||
      produit.quantite <= 0
    ) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    try {
      // upload image
      const uploadRes = await uploadImage(imageFile);
      const imageName = uploadRes.data.filename;

      // créer produit
      await createProduit({
        ...produit,
        image: imageName,
      });

      setSuccess("Produit ajouté avec succès !");
      setTimeout(() => navigate("/produits"), 1000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'ajout du produit");
    }
  };

  return (
    <div>
      <h1>Ajouter un produit</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Nom</label>
        <input type="text" name="nom" value={produit.nom} onChange={handleChange} />

        <label>Catégorie</label>
        <select name="categorie_id" value={produit.categorie_id} onChange={handleChange}>
          <option value="">Sélectionner</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nom}
            </option>
          ))}
        </select>

        <label>Image</label>
        <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />

        {imageFile && (
          <img src={URL.createObjectURL(imageFile)} width="120" alt="preview" />
        )}

        <label>Description</label>
        <input type="text" name="description" value={produit.description} onChange={handleChange} />

        <label>Prix</label>
        <input type="number" name="prix" min="1" value={produit.prix} onChange={handleChange} />

        <label>Quantité</label>
        <input type="number" name="quantite" min="1" value={produit.quantite} onChange={handleChange} />

        <button type="submit">Ajouter</button>
        <button type="button" onClick={() => navigate("/produits")}>Annuler</button>
      </form>
    </div>
  );
};

export default ProduitAdd;

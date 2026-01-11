import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduitById, updateProduit } from "../../services/produitService";
import { getCategories } from "../../services/categorieService";
import { uploadImage } from "../../services/uploadService";

const ProduitEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produit, setProduit] = useState({
    nom: "",
    categorie_id: "",
    image: "",
    description: "",
    prix: "",
    quantite: "",
  });

  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // charger produit + catégories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const produitRes = await getProduitById(id);
        setProduit(produitRes.data);

        const catRes = await getCategories();
        setCategories(catRes.data);
      } catch (err) {
        setError("Erreur de chargement des données");
      }
    };

    fetchData();
  }, [id]);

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
      !produit.description ||
      produit.prix <= 0 ||
      produit.quantite <= 0
    ) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    try {
      let imageName = produit.image;

      // si nouvelle image sélectionnée
      if (imageFile) {
        const uploadRes = await uploadImage(imageFile);
        imageName = uploadRes.data.filename;
      }

      await updateProduit(id, {
        ...produit,
        image: imageName,
      });

      setSuccess("Produit modifié avec succès !");
      setTimeout(() => navigate("/produits"), 1000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la modification");
    }
  };

  return (
    <div>
      <h1>Modifier le produit</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Nom</label>
        <input
          type="text"
          name="nom"
          value={produit.nom}
          onChange={handleChange}
          required
        />

        <label>Catégorie</label>
        <select
          name="categorie_id"
          value={produit.categorie_id}
          onChange={handleChange}
          required
        >
          <option value="">Sélectionner</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nom}
            </option>
          ))}
        </select>

        <label>Image actuelle</label>
        {produit.image && (
          <img
            src={`http://localhost:8000/uploads/${produit.image}`}
            alt={produit.nom}
            width="120"
            style={{ display: "block", marginBottom: "10px" }}
          />
        )}

        <label>Nouvelle image (optionnel)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        {imageFile && (
          <img
            src={URL.createObjectURL(imageFile)}
            alt="preview"
            width="120"
            style={{ marginTop: "10px" }}
          />
        )}

        <label>Description</label>
        <input
          type="text"
          name="description"
          value={produit.description}
          onChange={handleChange}
          required
        />

        <label>Prix</label>
        <input
          type="number"
          name="prix"
          min="1"
          value={produit.prix}
          onChange={handleChange}
          required
        />

        <label>Quantité</label>
        <input
          type="number"
          name="quantite"
          min="1"
          value={produit.quantite}
          onChange={handleChange}
          required
        />

        <button type="submit">Modifier</button>
        <button type="button" onClick={() => navigate("/produits")}>
          Annuler
        </button>
      </form>
    </div>
  );
};

export default ProduitEdit;

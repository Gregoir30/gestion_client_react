import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduitById } from "../../services/produitService";
import { getCategories } from "../../services/categorieService";
import { createOrder } from "../../services/orderService";

const ProduitShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produit, setProduit] = useState(null);
  const [categories, setCategories] = useState([]);
  const [quantite, setQuantite] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Charger produit + catégories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodRes = await getProduitById(id);
        setProduit(prodRes.data);

        const catRes = await getCategories();
        setCategories(catRes.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du produit");
      }
    };
    fetchData();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!produit) return <p>Chargement du produit...</p>;

  const categorie = categories.find((c) => c.id === produit.categorie_id);

  const handleOrder = async () => {
    if (quantite <= 0) {
      setError("Quantité invalide");
      return;
    }

    const orderData = {
      produit_id: produit.id,
      quantite,
      date: new Date().toISOString(),
      total: produit.prix * quantite,
    };

    try {
      await createOrder(orderData);
      setSuccess("Commande ajoutée avec succès !");
      setError("");
      setQuantite(1);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la commande");
    }
  };

  return (
    <div>
      <h1>Détails du produit</h1>

      <p><strong>Nom :</strong> {produit.nom}</p>
      <p><strong>Catégorie :</strong> {categorie ? categorie.nom : "Non définie"}</p>

      {produit.image && (
        <div>
          <strong>Image :</strong>
          <br />
          <img
            src={`http://localhost:8000/uploads/${produit.image}`}
            alt={produit.nom}
            width="200"
            style={{ marginTop: "10px" }}
          />
        </div>
      )}

      <p><strong>Description :</strong> {produit.description}</p>
      <p><strong>Prix :</strong> {produit.prix} €</p>
      <p><strong>Quantité disponible :</strong> {produit.quantite}</p>

      <div style={{ marginTop: "20px" }}>
        <label>
          Quantité à commander :
          <input
            type="number"
            min="1"
            max={produit.quantite}
            value={quantite}
            onChange={(e) => setQuantite(Number(e.target.value))}
            style={{ marginLeft: "10px", width: "60px" }}
          />
        </label>
        <button onClick={handleOrder} style={{ marginLeft: "10px" }}>
          Commander
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <button style={{ marginTop: "20px" }} onClick={() => navigate("/produits")}>
        Retour à la liste
      </button>
    </div>
  );
};

export default ProduitShow;

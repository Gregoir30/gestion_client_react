import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduitsByCategorie } from "../../services/produitService";
import { getCategories } from "../../services/categorieService";

const ProduitsByCategorie = () => {
  const { categorie_id } = useParams();
  const navigate = useNavigate();

  const [produits, setProduits] = useState([]);
  const [categorie, setCategorie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Produits de la catégorie
        const resProd = await getProduitsByCategorie(categorie_id);
        setProduits(resProd.data);

        // Nom de la catégorie
        const resCat = await getCategories();
        const cat = resCat.data.find((c) => c.id === categorie_id);
        setCategorie(cat);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement");
      }
    };
    fetchData();
  }, [categorie_id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!produits.length) return <p>Aucun produit trouvé pour cette catégorie</p>;

  return (
    <div>
      <h1>Produits de la catégorie : {categorie ? categorie.nom : "..."}</h1>

      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Description</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {produits.map((p) => (
            <tr key={p.id}>
              <td>{p.nom}</td>
              <td>{p.description}</td>
              <td>{p.prix} €</td>
              <td>{p.quantite}</td>
              <td>
                {p.image && (
                  <img
                    src={`http://localhost:8000/uploads/${p.image}`}
                    alt={p.nom}
                    width="80"
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => navigate("/produits")}>Retour à tous les produits</button>
    </div>
  );
};

export default ProduitsByCategorie;

import React, { useEffect, useState } from "react";
import { getOrders, createOrder, deleteOrder } from "../../services/orderService";
import { getProduits } from "../../services/produitService";

const OrderProduit = () => {
  const [orders, setOrders] = useState([]);
  const [produits, setProduits] = useState([]);
  const [selectedProduit, setSelectedProduit] = useState("");
  const [quantite, setQuantite] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Charger produits + commandes existantes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProd = await getProduits();
        setProduits(resProd.data);

        const resOrders = await getOrders();
        setOrders(resOrders.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement");
      }
    };
    fetchData();
  }, []);

  const handleAddOrder = async () => {
    setError("");
    setSuccess("");

    if (!selectedProduit || quantite <= 0) {
      setError("Sélectionnez un produit et une quantité valide");
      return;
    }

    const produit = produits.find((p) => p.id === selectedProduit);
    if (!produit) {
      setError("Produit non trouvé");
      return;
    }

    const newOrder = {
      produit_id: produit.id,
      quantite,
      date: new Date().toISOString(),
      total: produit.prix * quantite
    };

    try {
      await createOrder(newOrder);
      setOrders([...orders, newOrder]);
      setSuccess("Commande ajoutée avec succès !");
      setSelectedProduit("");
      setQuantite(1);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'ajout de la commande");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette commande ?")) {
      try {
        await deleteOrder(id);
        setOrders(orders.filter((o) => o.id !== id));
      } catch (err) {
        console.error(err);
        setError("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div>
      <h1>Gérer les commandes</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <div>
        <select
          value={selectedProduit}
          onChange={(e) => setSelectedProduit(e.target.value)}
        >
          <option value="">Sélectionnez un produit</option>
          {produits.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nom} - {p.prix} €
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantite}
          onChange={(e) => setQuantite(Number(e.target.value))}
        />

        <button onClick={handleAddOrder}>Ajouter la commande</button>
      </div>

      <h2>Liste des commandes</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Produit</th>
            <th>Quantité</th>
            <th>Total</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, index) => {
            const produit = produits.find((p) => p.id === o.produit_id);
            return (
              <tr key={index}>
                <td>{produit ? produit.nom : "Produit supprimé"}</td>
                <td>{o.quantite}</td>
                <td>{o.total} €</td>
                <td>{new Date(o.date).toLocaleString()}</td>
                <td>
                  <button onClick={() => handleDelete(o.id)}>Supprimer</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default OrderProduit;

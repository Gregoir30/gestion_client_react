import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
const ProduitDelete = () => {
    const navigate = useNavigate();
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const handleDelete = async (id) => {
        try {
            await deleteProduit(id);
            setSuccess("Produit supprimé avec succès");
            navigate("/produits");
        } catch (error) {
            setError("Erreur lors de la suppression du produit");
        }
    };
    useEffect(() => {
        deleteProduit(id);
    }, []);
    return <div>Produit Delete Component</div>;
}
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getClientById, updateClient } from "../../services/clientService";

const ClientEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [client, setClient] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // 🔄 Charger le client
    useEffect(() => {
        const fetchClient = async () => {
            try {
                const response = await getClientById(id);
                setClient(response.data);
                setLoading(false);
            } catch (err) {
                setError("Impossible de charger le client");
                setLoading(false);
            }
        };

        fetchClient();
    }, [id]);

    // ✍️ Gérer les changements de champs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setClient((prevClient) => ({
            ...prevClient,
            [name]: value
        }));
    };

    // 💾 Soumettre le formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateClient(id, client);
            alert("Client modifié avec succès !");
            navigate("/clients");
        } catch (err) {
            setError("Erreur lors de la modification du client");
        }
    };

    if (loading) return <p>Chargement...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div>
            <h1>Modifier le client</h1>

            <form onSubmit={handleSubmit}>
                <label>Nom</label>
                <input
                    type="text"
                    name="name"
                    value={client.name}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={client.email}
                    onChange={handleChange}
                    required
                />

                <label>Téléphone</label>
                <input
                    type="tel"
                    name="phone"
                    value={client.phone}
                    onChange={handleChange}
                    required
                />

                <label>Adresse</label>
                <input
                    type="text"
                    name="address"
                    value={client.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Modifier</button>
                <button type="button" onClick={() => navigate(-1)}>
                    Annuler
                </button>
            </form>
        </div>
    );
};

export default ClientEdit;

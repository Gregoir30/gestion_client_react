import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addClient } from "../../services/clientService";

const ClientAdd = () => {
    const navigate = useNavigate();

    const [client, setClient] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        address: "",
        role: "client"
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClient({
            ...client,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addClient(client);
            alert("Client ajouté avec succès !");
            navigate("/clients");
        } catch (err) {
            setError("Erreur lors de l'ajout du client");
        }
    };

    return (
        <div>
            <h1>Ajouter un client</h1>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}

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

                <label>Mot de passe</label>
                <input
                    type="password"
                    name="password"
                    value={client.password}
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

                <button type="submit">Ajouter</button>
                <button type="button" onClick={() => navigate("/clients")}>
                    Annuler
                </button>
            </form>
        </div>
    );
};

export default ClientAdd;

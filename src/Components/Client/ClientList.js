import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ClientList = () => {
  const [client, setClient] = React.useState([]);



const navigate = useNavigate();
const recuperClients = async () => {
    try {
        const response = await axios.get("http://localhost:3001/clients");
        console.log(response.data);
        setClient(response.data);
    } catch (error) {
        console.error("Error fetching clients:", error);
        setClient([]);
    }
}
useEffect(() => {
    recuperClients();
}, []);



  return (
    <div>
        <button onClick={() => navigate('/clients/add')}> <i className="fas fa-plus"></i>
            Ajouter un client</button>
        <h1>Client List</h1>
        <table className="clientList" border="1" cellPadding="5" cellSpacing="0">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th>Adresse</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody >
                {client.map(clients => (
                    <tr key={clients.id}>
                        <td>
                            {clients.id}
                        </td>
                        <td>
                            {clients.name}
                        </td>
                        <td>
                            {clients.email}
                        </td>
                        <td>
                            {clients.phone}
                        </td>
                        <td>
                            {clients.address}
                        </td>
                        <td>
                            {clients.role}
                        </td>
                        <td>
                            <button onClick={() => navigate(`/clients/show/${clients.id}`)}> <i className="fas fa-eye"></i>
                                Voir</button>
                            <button onClick={() => navigate(`/clients/edit/${clients.id}`)}> <i className="fas fa-edit"></i>
                                Modifier</button>
                            <button onClick={async () => {
                                await axios.delete(`http://localhost:3001/clients/${clients.id}`);
                                recuperClients();
                            }}> <i className="fas fa-trash"></i>
                             Supprimer</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}
export default ClientList;
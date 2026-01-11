import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getClientById } from '../../services/clientService';

const ClientShow = () => {
  const { id } = useParams();
  const [client, setClientById] = useState({});

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await getClientById(id);
        setClientById(response.data);
      } catch (error) {
        console.error('Error fetching client:', error);
      }
    };
    
    fetchClient();
  }, [id]);

  return (
    <div>
        <h1>Detail Client</h1>
        <p><strong>ID :</strong> {client.id}</p>
        <p><strong>Nom :</strong> {client.name}</p>
        <p><strong>Email :</strong> {client.email}</p>
        <p><strong>Téléphone :</strong> {client.phone}</p>
        <p><strong>Adresse :</strong> {client.address}</p>

    </div>
  );
};

export default ClientShow;

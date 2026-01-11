import axios from 'axios';

const deleteClient = async (id) => {
  try {
    await axios.delete(`http://localhost:3001/clients/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Error deleting client:", error);
    return { success: false, error };
  }
};

export default deleteClient;
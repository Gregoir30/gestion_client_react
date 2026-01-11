import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./Components/HomePage";
import ClientList from "./Components/Client/ClientList";
import ClientAdd from "./Components/Client/ClientAdd";
import ClientEdit from "./Components/Client/ClientEdit";
import ClientShow from "./Components/Client/ClientShow";
import ProduitList from "./Components/Produit/ProduitList";
import ProduitAdd from "./Components/Produit/ProduitAdd";
import ProduitEdit from "./Components/Produit/ProduitEdit";
import Order from "./Components/Order/Order";
import Users from './Components/User/Users';



// Templates
import Header from "./Components/template/Header";
import Footer from "./Components/template/Footer";

function App() {
  const [error, setError] = useState(""); 
  const [success, setSuccess] = useState("");
  return (
    <Router>
      {/* Header commun */}
      <Header />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/clients" element={<ClientList />} />
        <Route path="/clients/add" element={<ClientAdd />} />
        <Route path="/clients/edit/:id" element={<ClientEdit />} />
        <Route path="/clients/show/:id" element={<ClientShow />} />

        <Route path="/produits" element={<ProduitList />} />
        <Route path="/produits/add" element={<ProduitAdd />} />
        <Route path="/produits/edit/:id" element={<ProduitEdit />} />

        <Route path="/orders/add/:id" element={<Order />} />
        <Route path="/orders/show/:id" element={<Order />} />
        <Route path="/Users" element={<Users />} />

        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>

      {/* Footer commun */}
      <Footer />
    </Router>
  );
}

export default App;
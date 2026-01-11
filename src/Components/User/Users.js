import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaEdit, 
  FaTrash, 
  FaEnvelope, 
  FaPhone, 
  FaBriefcase, 
  FaUserTie,
  FaPlus,
  FaSearch,
  FaFilter
} from 'react-icons/fa';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPosition, setFilterPosition] = useState('');
    
    const [newEmployee, setNewEmployee] = useState({ 
        name: '', 
        position: '', 
        email: '', 
        phone: '',
        department: '',
        salary: '',
        hireDate: ''
    });

    // Configuration Axios
    const api = axios.create({
        baseURL: 'http://localhost:3001',
        timeout: 5000,
        headers: {
            'Content-Type': 'application/json',
        }
    });

    // Positions disponibles
    const positions = ['Manager', 'Developer', 'Designer', 'HR', 'Sales', 'Marketing', 'Support'];

    // Fetch employees
    useEffect(() => {
        fetchEmployees();
    }, []);

    // Filter employees when search term or filter changes
    useEffect(() => {
        let result = employees;
        
        if (searchTerm) {
            result = result.filter(employee => 
                employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                employee.position.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        if (filterPosition) {
            result = result.filter(employee => employee.position === filterPosition);
        }
        
        setFilteredEmployees(result);
    }, [searchTerm, filterPosition, employees]);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get('/employees');
            setEmployees(response.data);
            setFilteredEmployees(response.data);
        } catch (error) {
            console.error('Error fetching employees:', error);
            setError('Erreur lors du chargement des employés');
        } finally {
            setLoading(false);
        }
    };

    // Add employee
    const handleAddEmployee = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/employees', newEmployee);
            setEmployees([...employees, response.data]);
            setNewEmployee({ 
                name: '', 
                position: '', 
                email: '', 
                phone: '',
                department: '',
                salary: '',
                hireDate: ''
            });
            setShowAddForm(false);
            alert('Employé ajouté avec succès!');
        } catch (error) {
            console.error('Error adding employee:', error);
            alert('Erreur lors de l\'ajout de l\'employé');
        }
    };

    // Update employee
    const handleUpdateEmployee = async (id, updatedData) => {
        try {
            const response = await api.put(`/employees/${id}`, updatedData);
            setEmployees(employees.map(employee => employee.id === id ? response.data : employee));
            setEditingEmployee(null);
            alert('Employé mis à jour avec succès!');
        } catch (error) {
            console.error('Error updating employee:', error);
            alert('Erreur lors de la mise à jour de l\'employé');
        }
    };

    // Delete employee
    const handleDeleteEmployee = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet employé?')) {
            try {
                await api.delete(`/employees/${id}`);
                setEmployees(employees.filter(employee => employee.id !== id));
                alert('Employé supprimé avec succès!');
            } catch (error) {
                console.error('Error deleting employee:', error);
                alert('Erreur lors de la suppression de l\'employé');
            }
        }
    };

    // Edit employee form
    const handleEditClick = (employee) => {
        setEditingEmployee({ ...employee });
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (editingEmployee) {
            handleUpdateEmployee(editingEmployee.id, editingEmployee);
        }
    };

    // Get managers count
    const managersCount = employees.filter(emp => emp.position === 'Manager').length;

    // Calculate total salary
    const totalSalary = employees.reduce((sum, employee) => 
        sum + (parseFloat(employee.salary) || 0), 0
    );

    // Get unique departments
    const departments = [...new Set(employees.map(e => e.department).filter(Boolean))];

    return (
        <div className="container mx-auto p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Gestion des Employés</h1>
                    <p className="text-gray-600 mt-1">Gérez vos employés et managers</p>
                </div>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg shadow transition duration-300 flex items-center space-x-2"
                >
                    <FaPlus />
                    <span>{showAddForm ? 'Annuler' : 'Ajouter un employé'}</span>
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 shadow-sm">
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <FaUserTie className="text-blue-600 text-xl" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-blue-800">Total Employés</h3>
                            <p className="text-3xl font-bold text-blue-600">{employees.length}</p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-100 shadow-sm">
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-purple-100 rounded-lg">
                            <FaBriefcase className="text-purple-600 text-xl" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-purple-800">Managers</h3>
                            <p className="text-3xl font-bold text-purple-600">{managersCount}</p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-green-50 p-6 rounded-lg border border-green-100 shadow-sm">
                    <h3 className="text-lg font-semibold text-green-800">Masse Salariale</h3>
                    <p className="text-3xl font-bold text-green-600">
                        {totalSalary.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </p>
                </div>
                
                <div className="bg-orange-50 p-6 rounded-lg border border-orange-100 shadow-sm">
                    <h3 className="text-lg font-semibold text-orange-800">Départements</h3>
                    <p className="text-3xl font-bold text-orange-600">{departments.length}</p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher un employé..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                
                <div className="relative">
                    <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                        value={filterPosition}
                        onChange={(e) => setFilterPosition(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                    >
                        <option value="">Tous les postes</option>
                        {positions.map(pos => (
                            <option key={pos} value={pos}>{pos}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Add Employee Form */}
            {showAddForm && (
                <div className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center space-x-2">
                        <FaPlus className="text-green-500" />
                        <span>Ajouter un nouvel employé</span>
                    </h2>
                    <form onSubmit={handleAddEmployee} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nom complet *
                                </label>
                                <input
                                    type="text"
                                    value={newEmployee.name}
                                    onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                    placeholder="John Doe"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Poste *
                                </label>
                                <select
                                    value={newEmployee.position}
                                    onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                >
                                    <option value="">Sélectionner un poste</option>
                                    {positions.map(pos => (
                                        <option key={pos} value={pos}>{pos}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email *
                                </label>
                                <div className="relative">
                                    <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        value={newEmployee.email}
                                        onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        required
                                        placeholder="john.doe@entreprise.com"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Téléphone
                                </label>
                                <div className="relative">
                                    <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="tel"
                                        value={newEmployee.phone}
                                        onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="123-456-7890"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Département
                                </label>
                                <input
                                    type="text"
                                    value={newEmployee.department}
                                    onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="IT"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Salaire (€)
                                </label>
                                <input
                                    type="number"
                                    value={newEmployee.salary}
                                    onChange={(e) => setNewEmployee({...newEmployee, salary: e.target.value})}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="3000"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>
                        
                        <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition duration-300 font-medium"
                            >
                                Ajouter l'employé
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Edit Employee Modal */}
            {editingEmployee && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Modifier l'employé</h2>
                            <button
                                onClick={() => setEditingEmployee(null)}
                                className="text-gray-500 hover:text-gray-700 text-xl"
                            >
                                ✕
                            </button>
                        </div>
                        <form onSubmit={handleEditSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Nom complet
                                    </label>
                                    <input
                                        type="text"
                                        value={editingEmployee.name || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, name: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Poste
                                    </label>
                                    <select
                                        value={editingEmployee.position || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, position: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                        required
                                    >
                                        {positions.map(pos => (
                                            <option key={pos} value={pos}>{pos}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={editingEmployee.email || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, email: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        value={editingEmployee.phone || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, phone: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Département
                                    </label>
                                    <input
                                        type="text"
                                        value={editingEmployee.department || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, department: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Salaire (€)
                                    </label>
                                    <input
                                        type="number"
                                        value={editingEmployee.salary || ''}
                                        onChange={(e) => setEditingEmployee({...editingEmployee, salary: e.target.value})}
                                        className="w-full p-3 border border-gray-300 rounded-lg"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                            </div>
                            
                            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                                <button
                                    type="button"
                                    onClick={() => setEditingEmployee(null)}
                                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition duration-300 font-medium"
                                >
                                    Enregistrer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
                    <span className="flex-grow">{error}</span>
                    <button onClick={() => setError(null)} className="text-red-700 hover:text-red-900">
                        ✕
                    </button>
                </div>
            )}

            {/* Employees Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Nom
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Poste
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Contact
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Département
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center space-y-4">
                                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                                            <span className="text-gray-600 text-lg">Chargement des employés...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredEmployees.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="text-gray-400 text-5xl">👥</div>
                                            <p className="text-gray-500 text-lg">Aucun employé trouvé</p>
                                            {searchTerm && (
                                                <button
                                                    onClick={() => setSearchTerm('')}
                                                    className="text-blue-500 hover:text-blue-700"
                                                >
                                                    Réinitialiser la recherche
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredEmployees.map(employee => (
                                    <tr key={employee.id} className="hover:bg-gray-50 transition duration-150">
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                                                <div className="text-xs text-gray-500">ID: {employee.id}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                                employee.position === 'Manager' 
                                                    ? 'bg-purple-100 text-purple-800' 
                                                    : 'bg-blue-100 text-blue-800'
                                            }`}>
                                                {employee.position}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <FaEnvelope className="mr-2" />
                                                    {employee.email}
                                                </div>
                                                {employee.phone && (
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        <FaPhone className="mr-2" />
                                                        {employee.phone}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">{employee.department || 'Non spécifié'}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex space-x-3">
                                                <button
                                                    onClick={() => handleEditClick(employee)}
                                                    className="flex items-center text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition duration-300"
                                                    title="Éditer"
                                                >
                                                    <FaEdit className="mr-2" />
                                                    <span>Éditer</span>
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteEmployee(employee.id)}
                                                    className="flex items-center text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition duration-300"
                                                    title="Supprimer"
                                                >
                                                    <FaTrash className="mr-2" />
                                                    <span>Supprimer</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer Stats */}
            {!loading && filteredEmployees.length > 0 && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200 flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                        Affichage de <span className="font-semibold">{filteredEmployees.length}</span> employé(s) sur {employees.length}
                    </p>
                    <div className="flex space-x-4">
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="text-sm text-blue-500 hover:text-blue-700"
                            >
                                Réinitialiser la recherche
                            </button>
                        )}
                        {filterPosition && (
                            <button
                                onClick={() => setFilterPosition('')}
                                className="text-sm text-blue-500 hover:text-blue-700"
                            >
                                Réinitialiser le filtre
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;
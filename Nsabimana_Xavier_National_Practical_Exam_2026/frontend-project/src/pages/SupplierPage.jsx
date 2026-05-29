import React, { useState, useEffect } from 'react';
import { getSuppliers, createSupplier } from '../services/api';

const SupplierPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    supplierCode: '',
    supplierName: '',
    telephone: '',
    address: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const response = await getSuppliers();
      setSuppliers(response.data);
    } catch (err) {
      setError('Failed to fetch suppliers');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.supplierCode || !formData.supplierName) {
      setError('Supplier code and name are required');
      return;
    }

    try {
      await createSupplier(formData);
      setSuccess('Supplier created successfully!');
      setFormData({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
      fetchSuppliers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create supplier');
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Supplier Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Supplier</h2>

              {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
              {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="supplierCode"
                  placeholder="Supplier Code"
                  value={formData.supplierCode}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
                <input
                  type="text"
                  name="supplierName"
                  placeholder="Supplier Name"
                  value={formData.supplierName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
                <input
                  type="text"
                  name="telephone"
                  placeholder="Telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-lg transition"
                >
                  Add Supplier
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Suppliers List</h2>

              {loading ? (
                <p className="text-gray-600">Loading suppliers...</p>
              ) : suppliers.length === 0 ? (
                <p className="text-gray-600">No suppliers found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left font-semibold">Code</th>
                        <th className="px-4 py-2 text-left font-semibold">Name</th>
                        <th className="px-4 py-2 text-left font-semibold">Telephone</th>
                        <th className="px-4 py-2 text-left font-semibold">Email</th>
                      </tr>
                    </thead>
                    <tbody>
                      {suppliers.map((supplier) => (
                        <tr key={supplier.supplierCode} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">{supplier.supplierCode}</td>
                          <td className="px-4 py-3">{supplier.supplierName}</td>
                          <td className="px-4 py-3">{supplier.telephone || '-'}</td>
                          <td className="px-4 py-3">{supplier.email || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplierPage;

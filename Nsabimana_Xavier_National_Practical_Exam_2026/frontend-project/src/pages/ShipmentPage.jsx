import React, { useState, useEffect } from 'react';
import { getShipments, getSuppliers, createShipment, updateShipment, deleteShipment } from '../services/api';

const ShipmentPage = () => {
  const [shipments, setShipments] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    shipmentNumber: '',
    shipmentDate: '',
    shipmentStatus: 'Pending',
    destination: '',
    supplierCode: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [shipmentsRes, suppliersRes] = await Promise.all([
        getShipments(),
        getSuppliers()
      ]);
      setShipments(shipmentsRes.data);
      setSuppliers(suppliersRes.data);
    } catch (err) {
      setError('Failed to fetch data');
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

    if (!formData.shipmentNumber || !formData.shipmentDate || !formData.supplierCode) {
      setError('Shipment number, date, and supplier are required');
      return;
    }

    try {
      if (editingId) {
        await updateShipment(editingId, formData);
        setSuccess('Shipment updated successfully!');
      } else {
        await createShipment(formData);
        setSuccess('Shipment created successfully!');
      }
      setFormData({
        shipmentNumber: '',
        shipmentDate: '',
        shipmentStatus: 'Pending',
        destination: '',
        supplierCode: ''
      });
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save shipment');
    }
  };

  const handleEdit = (shipment) => {
    setFormData(shipment);
    setEditingId(shipment.shipmentNumber);
  };

  const handleDelete = async (shipmentNumber) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      try {
        await deleteShipment(shipmentNumber);
        setSuccess('Shipment deleted successfully!');
        fetchData();
      } catch (err) {
        setError('Failed to delete shipment');
      }
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Shipment Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                {editingId ? 'Edit Shipment' : 'Add New Shipment'}
              </h2>

              {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
              {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="shipmentNumber"
                  placeholder="Shipment Number"
                  value={formData.shipmentNumber}
                  onChange={handleChange}
                  disabled={!!editingId}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-100"
                  required
                />
                <input
                  type="date"
                  name="shipmentDate"
                  value={formData.shipmentDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
                <select
                  name="supplierCode"
                  value={formData.supplierCode}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map((s) => (
                    <option key={s.supplierCode} value={s.supplierCode}>
                      {s.supplierName}
                    </option>
                  ))}
                </select>
                <select
                  name="shipmentStatus"
                  value={formData.shipmentStatus}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 status-select"
                >
                  <option value="Pending ">Pending</option>
                  <option value="In Transit ">In Transit</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-lg transition"
                  >
                    {editingId ? 'Update' : 'Add'} Shipment
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          shipmentNumber: '',
                          shipmentDate: '',
                          shipmentStatus: 'Pending',
                          destination: '',
                          supplierCode: ''
                        });
                      }}
                      className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 rounded-lg transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Shipments List</h2>

              {loading ? (
                <p className="text-gray-600">Loading shipments...</p>
              ) : shipments.length === 0 ? (
                <p className="text-gray-600">No shipments found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left font-semibold">Number</th>
                        <th className="px-4 py-2 text-left font-semibold">Date</th>
                        <th className="px-4 py-2 text-left font-semibold">Status</th>
                        <th className="px-4 py-2 text-left font-semibold">Supplier</th>
                        <th className="px-4 py-2 text-left font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.map((shipment) => (
                        <tr key={shipment.shipmentNumber} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">{shipment.shipmentNumber}</td>
                          <td className="px-4 py-3">{shipment.shipmentDate}</td>
                          <td className="px-4 py-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              shipment.shipmentStatus === 'Delivered' ? 'bg-green-100 text-green-800' :
                              shipment.shipmentStatus === 'In Transit' ? 'bg-orange-100 text-orange-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {shipment.shipmentStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3">{shipment.supplierName || '-'}</td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleEdit(shipment)}
                              className="text-orange-600 hover:text-orange-800 mr-2"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(shipment.shipmentNumber)}
                              className="text-red-600 hover:text-red-800"
                            >
                              Delete
                            </button>
                          </td>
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

export default ShipmentPage;

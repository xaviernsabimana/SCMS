import React, { useState, useEffect } from 'react';
import { getDeliveries, getShipments, createDelivery, updateDelivery, deleteDelivery } from '../services/api';

const DeliveryPage = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    deliveryCode: '',
    deliveryDate: '',
    quantityDelivered: '',
    deliveryStatus: 'Success',
    shipmentNumber: ''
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
      const [deliveriesRes, shipmentsRes] = await Promise.all([
        getDeliveries(),
        getShipments()
      ]);
      setDeliveries(deliveriesRes.data);
      setShipments(shipmentsRes.data);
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

    if (!formData.deliveryCode || !formData.deliveryDate || !formData.quantityDelivered || !formData.shipmentNumber) {
      setError('All delivery fields are required');
      return;
    }

    try {
      if (editingId) {
        await updateDelivery(editingId, formData);
        setSuccess('Delivery updated successfully!');
      } else {
        await createDelivery(formData);
        setSuccess('Delivery created successfully!');
      }
      setFormData({
        deliveryCode: '',
        deliveryDate: '',
        quantityDelivered: '',
        deliveryStatus: 'Success',
        shipmentNumber: ''
      });
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save delivery');
    }
  };

  const handleEdit = (delivery) => {
    setFormData(delivery);
    setEditingId(delivery.deliveryCode);
  };

  const handleDelete = async (deliveryCode) => {
    if (window.confirm('Are you sure you want to delete this delivery?')) {
      try {
        await deleteDelivery(deliveryCode);
        setSuccess('Delivery deleted successfully!');
        fetchData();
      } catch (err) {
        setError('Failed to delete delivery');
      }
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Delivery Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                {editingId ? 'Edit Delivery' : 'Add New Delivery'}
              </h2>

              {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
              {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="deliveryCode"
                  placeholder="Delivery Code"
                  value={formData.deliveryCode}
                  onChange={handleChange}
                  disabled={!!editingId}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-100"
                  required
                />
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
                <input
                  type="number"
                  name="quantityDelivered"
                  placeholder="Quantity Delivered"
                  value={formData.quantityDelivered}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
                <select
                  name="shipmentNumber"
                  value={formData.shipmentNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                >
                  <option value="">Select Shipment</option>
                  {shipments.map((s) => (
                    <option key={s.shipmentNumber} value={s.shipmentNumber}>
                      {s.shipmentNumber} - {s.destination}
                    </option>
                  ))}
                </select>
                <select
                  name="deliveryStatus"
                  value={formData.deliveryStatus}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 status-select"
                >
                  <option value="Success">Success</option>
                  <option value="Delayed">Delayed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-lg transition"
                  >
                    {editingId ? 'Update' : 'Add'} Delivery
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          deliveryCode: '',
                          deliveryDate: '',
                          quantityDelivered: '',
                          deliveryStatus: 'Success',
                          shipmentNumber: ''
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
              <h2 className="text-xl font-bold text-gray-800 mb-4">Deliveries List</h2>

              {loading ? (
                <p className="text-gray-600">Loading deliveries...</p>
              ) : deliveries.length === 0 ? (
                <p className="text-gray-600">No deliveries found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left font-semibold">Code</th>
                        <th className="px-4 py-2 text-left font-semibold">Date</th>
                        <th className="px-4 py-2 text-left font-semibold">Quantity</th>
                        <th className="px-4 py-2 text-left font-semibold">Status</th>
                        <th className="px-4 py-2 text-left font-semibold">Shipment</th>
                        <th className="px-4 py-2 text-left font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deliveries.map((delivery) => (
                        <tr key={delivery.deliveryCode} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">{delivery.deliveryCode}</td>
                          <td className="px-4 py-3">{delivery.deliveryDate}</td>
                          <td className="px-4 py-3">{delivery.quantityDelivered}</td>
                          <td className="px-4 py-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              delivery.deliveryStatus === 'Success' ? 'bg-green-100 text-green-800' :
                              delivery.deliveryStatus === 'Delayed' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {delivery.deliveryStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3">{delivery.shipmentNumber}</td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleEdit(delivery)}
                              className="text-orange-600 hover:text-orange-800 mr-2"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(delivery.deliveryCode)}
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

export default DeliveryPage;

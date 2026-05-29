import React, { useState, useEffect } from 'react';
import { getDailyReport, getWeeklyReport, getMonthlyReport } from '../services/api';

const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState('daily');
  const [reports, setReports] = useState({
    daily: null,
    weekly: null,
    monthly: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const [daily, weekly, monthly] = await Promise.all([
        getDailyReport(),
        getWeeklyReport(),
        getMonthlyReport()
      ]);
      setReports({
        daily: daily.data,
        weekly: weekly.data,
        monthly: monthly.data
      });
    } catch (err) {
      setError('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ label, value, color }) => (
    <div className={`bg-${color}-50 border-l-4 border-${color}-500 p-4 rounded shadow`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{label}</p>
          <p className="text-3xl font-bold text-gray-800">{value || 0}</p>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    if (loading) return <p className="text-gray-600">Loading...</p>;
    if (error) return <p className="text-red-600">{error}</p>;

    const data = reports[activeTab];
    if (!data) return null;

    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            {activeTab === 'daily' && `Daily Report - ${data.date}`}
            {activeTab === 'weekly' && `Weekly Report - ${data.week}`}
            {activeTab === 'monthly' && `Monthly Report - ${data.month}`}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Suppliers" value={data.suppliers?.count || 0} color="orange" />
          <StatCard label="Shipments" value={data.shipments?.length || 0} color="green" />
          <StatCard label="Deliveries" value={data.deliveries?.length || 0} color="purple" />
        </div>

        {data.shipments && data.shipments.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4">Shipment Breakdown</h4>
            <div className="space-y-2">
              {data.shipments.map((s, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{s.shipmentStatus}</span>
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                    {s.count} shipments
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.deliveries && data.deliveries.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4">Delivery Breakdown</h4>
            <div className="space-y-2">
              {data.deliveries.map((d, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{d.deliveryStatus}</span>
                  <span className={`text-white px-3 py-1 rounded-full text-sm ${
                    d.deliveryStatus === 'Success' ? 'bg-green-500' :
                    d.deliveryStatus === 'Delayed' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}>
                    {d.count} deliveries
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Reports & Analytics</h1>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex gap-4 mb-6 border-b">
            <button
              onClick={() => setActiveTab('daily')}
              className={`px-6 py-3 font-semibold transition border-b-2 ${
                activeTab === 'daily'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setActiveTab('weekly')}
              className={`px-6 py-3 font-semibold transition border-b-2 ${
                activeTab === 'weekly'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setActiveTab('monthly')}
              className={`px-6 py-3 font-semibold transition border-b-2 ${
                activeTab === 'monthly'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Monthly
            </button>
          </div>

          <button
            onClick={fetchReports}
            className="mb-6 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            Refresh Reports
          </button>

          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;

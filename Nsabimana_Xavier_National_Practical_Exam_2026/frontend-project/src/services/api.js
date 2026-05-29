import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = (credentials) => apiClient.post('/auth/login', credentials);
export const getSuppliers = () => apiClient.get('/suppliers');
export const createSupplier = (data) => apiClient.post('/suppliers', data);
export const getShipments = () => apiClient.get('/shipments');
export const createShipment = (data) => apiClient.post('/shipments', data);
export const updateShipment = (shipmentNumber, data) => apiClient.put(`/shipments/${shipmentNumber}`, data);
export const deleteShipment = (shipmentNumber) => apiClient.delete(`/shipments/${shipmentNumber}`);
export const getDeliveries = () => apiClient.get('/deliveries');
export const createDelivery = (data) => apiClient.post('/deliveries', data);
export const updateDelivery = (deliveryCode, data) => apiClient.put(`/deliveries/${deliveryCode}`, data);
export const deleteDelivery = (deliveryCode) => apiClient.delete(`/deliveries/${deliveryCode}`);
export const getDailyReport = () => apiClient.get('/reports/daily');
export const getWeeklyReport = () => apiClient.get('/reports/weekly');
export const getMonthlyReport = () => apiClient.get('/reports/monthly');

export default apiClient;

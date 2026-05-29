-- Create database
CREATE DATABASE IF NOT EXISTS SCMS;
USE SCMS;

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Supplier table
CREATE TABLE IF NOT EXISTS supplier (
  supplierCode VARCHAR(50) PRIMARY KEY,
  supplierName VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  address VARCHAR(255),
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shipment table
CREATE TABLE IF NOT EXISTS shipment (
  shipmentNumber VARCHAR(50) PRIMARY KEY,
  shipmentDate DATE NOT NULL,
  shipmentStatus ENUM('Pending', 'In Transit', 'Delivered') DEFAULT 'Pending',
  destination VARCHAR(255),
  supplierCode VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (supplierCode) REFERENCES supplier(supplierCode) ON DELETE CASCADE
);

-- Delivery table
CREATE TABLE IF NOT EXISTS delivery (
  deliveryCode VARCHAR(50) PRIMARY KEY,
  deliveryDate DATE NOT NULL,
  quantityDelivered INT NOT NULL,
  deliveryStatus ENUM('Success', 'Delayed', 'Cancelled') DEFAULT 'Success',
  shipmentNumber VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (shipmentNumber) REFERENCES shipment(shipmentNumber) ON DELETE CASCADE
);

-- Insert sample user for testing (username: admin, password: admin123)
INSERT INTO users (username, password) VALUES 
('admin', 'admin123'),
('user1', 'password123');


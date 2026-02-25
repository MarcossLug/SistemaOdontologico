CREATE DATABASE IF NOT EXISTS smiluster;
USE smiluster;

-- Crear tabla Licenses si no existe
CREATE TABLE IF NOT EXISTS Licenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    expirationDate DATETIME,
    licenseKey VARCHAR(255),
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Crear tabla Users si no existe
CREATE TABLE IF NOT EXISTS Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    firstName VARCHAR(255),
    lastName VARCHAR(255),
    phone VARCHAR(255),
    role VARCHAR(50),
    licenseID INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (licenseID) REFERENCES Licenses(id)
);

-- Insertar datos iniciales
INSERT INTO Licenses (expirationDate, licenseKey) VALUES (DATE_ADD(NOW(), INTERVAL 1 YEAR), "SMILUSTER-DEFAULT-LICENSE-2025");
INSERT INTO Users (email, password, firstName, lastName, phone, role, licenseID) VALUES ("admin@smiluster.com", "$2b$10$d0mLPy4UiFSDpxsgjTwgeOuC7lomIpLA8EhJ2DEhU4Aq014hC7Tce", "Admin", "User", "1234567890", "Doctor", 1);
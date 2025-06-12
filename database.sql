-- PowerGym Management System Database
-- Import this file into phpMyAdmin

CREATE DATABASE IF NOT EXISTS powergym;
USE powergym;

-- Users table for authentication
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'coach', 'member') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Members table
CREATE TABLE members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    age INT NOT NULL,
    membership_months INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    member_id VARCHAR(10) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Coaches table
CREATE TABLE coaches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    hire_date DATE NOT NULL,
    salary DECIMAL(10,2) NOT NULL,
    last_payment_date DATE,
    next_payment_date DATE,
    specialization VARCHAR(255) DEFAULT 'General Fitness',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Payments table
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT,
    amount DECIMAL(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    months_paid INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
);

-- Insert sample admin user (password: admin123)
INSERT INTO users (email, password, role) VALUES 
('admin@powergym.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert sample coach user (password: coach123)
INSERT INTO users (email, password, role) VALUES 
('coach@powergym.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'coach');

-- Insert sample member user (password: member123)
INSERT INTO users (email, password, role) VALUES 
('member@powergym.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'member');

-- Insert sample coach data
INSERT INTO coaches (user_id, full_name, phone, hire_date, salary, next_payment_date, specialization) VALUES 
(2, 'Mike Johnson', '+1555123456', '2024-01-01', 3000.00, '2024-12-31', 'Strength Training');

-- Insert sample member data
INSERT INTO members (user_id, full_name, phone, address, age, membership_months, start_date, end_date, member_id) VALUES 
(3, 'John Doe', '+1234567890', '123 Main St, City', 28, 6, '2024-06-01', '2024-12-01', 'M001');

-- Insert more sample members
INSERT INTO users (email, password, role) VALUES 
('jane@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'member'),
('bob@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'member');

INSERT INTO members (user_id, full_name, phone, address, age, membership_months, start_date, end_date, member_id) VALUES 
(4, 'Jane Smith', '+1987654321', '456 Oak Ave, Town', 25, 3, '2024-09-01', '2024-12-01', 'M002'),
(5, 'Bob Wilson', '+1555987654', '789 Pine St, Village', 32, 12, '2024-01-01', '2024-12-31', 'M003');

-- Create a trigger to automatically update member status based on end_date
DELIMITER //
CREATE TRIGGER update_member_status 
BEFORE UPDATE ON members
FOR EACH ROW
BEGIN
    IF NEW.end_date < CURDATE() THEN
        SET NEW.is_active = FALSE;
    ELSE
        SET NEW.is_active = TRUE;
    END IF;
END//
DELIMITER ;

-- Create a stored procedure to check and update expired memberships
DELIMITER //
CREATE PROCEDURE UpdateExpiredMemberships()
BEGIN
    UPDATE members 
    SET is_active = FALSE 
    WHERE end_date < CURDATE() AND is_active = TRUE;
END//
DELIMITER ;

-- Sample data for SmartBank application
-- This file will be automatically executed when the application starts

-- Insert sample users
INSERT INTO users (id, username, email, password) VALUES 
(1, 'alex', 'alex@smartbank.com', '$2a$10$XPTxWgYAHw8SQzNqNZkW7eQQWcWyG5wJ3J1qGdH7nBxGKoYRnUY1C'), -- password: password123
(2, 'john', 'john@smartbank.com', '$2a$10$XPTxWgYAHw8SQzNqNZkW7eQQWcWyG5wJ3J1qGdH7nBxGKoYRnUY1C'),
(3, 'sarah', 'sarah@smartbank.com', '$2a$10$XPTxWgYAHw8SQzNqNZkW7eQQWcWyG5wJ3J1qGdH7nBxGKoYRnUY1C');

-- Insert sample accounts
INSERT INTO accounts (id, account_number, balance, user_id) VALUES 
(1, '1234567890', 72839.00, 1),
(2, '0987654321', 25000.50, 2),
(3, '1122334455', 5000.00, 3),
(4, '5566778899', 15000.75, 1);

-- Insert sample transactions
INSERT INTO transactions (id, from_account_id, to_account_id, amount, timestamp) VALUES 
(1, 2, 1, 2500.00, '2024-09-29 09:00:00'),
(2, 1, 3, 15.99, '2024-09-29 10:30:00'),
(3, 1, 4, 89.50, '2024-09-29 14:15:00'),
(4, 4, 1, 124.80, '2024-09-29 16:45:00'),
(5, 2, 1, 500.00, '2024-09-28 11:20:00'),
(6, 1, 3, 25.00, '2024-09-28 13:10:00'),
(7, 3, 1, 75.30, '2024-09-27 08:30:00'),
(8, 1, 2, 200.00, '2024-09-27 15:45:00');

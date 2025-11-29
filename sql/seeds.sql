
INSERT INTO users (name, balance)
VALUES
('Alice', 100.00),
('Bob', 5.50)
ON CONFLICT DO NOTHING;


INSERT INTO products (name, price, description) VALUES
('Magic Widget', 12.50, 'A made-up magical widget'),
('Pro Gizmo', 45.75, 'Professional gizmo'),
('Tiny Item', 0.99, 'Cheap tiny item')
ON CONFLICT DO NOTHING;

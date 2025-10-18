CREATE TABLE menu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  price DECIMAL(10,2)
);

INSERT INTO menu (name, price) VALUES
('Espresso', 45),
('Cappuccino', 50),
('Latte', 55);

-- Seed sample fashion products
INSERT INTO public.products (name, description, price, image_url, category, sizes, colors, stock) VALUES
  ('Classic White T-Shirt', 'Premium cotton t-shirt with a modern fit', 29.99, '/placeholder.svg?height=400&width=400', 'Tops', ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['White', 'Black', 'Gray'], 100),
  ('Slim Fit Jeans', 'Comfortable stretch denim in a slim fit', 89.99, '/placeholder.svg?height=400&width=400', 'Bottoms', ARRAY['28', '30', '32', '34', '36'], ARRAY['Dark Blue', 'Light Blue', 'Black'], 75),
  ('Leather Jacket', 'Genuine leather jacket with modern styling', 299.99, '/placeholder.svg?height=400&width=400', 'Outerwear', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Black', 'Brown'], 30),
  ('Casual Sneakers', 'Comfortable everyday sneakers', 79.99, '/placeholder.svg?height=400&width=400', 'Shoes', ARRAY['7', '8', '9', '10', '11'], ARRAY['White', 'Black', 'Gray'], 60),
  ('Summer Dress', 'Light and breezy summer dress', 69.99, '/placeholder.svg?height=400&width=400', 'Dresses', ARRAY['XS', 'S', 'M', 'L'], ARRAY['Floral', 'Blue', 'Pink'], 50),
  ('Wool Sweater', 'Cozy wool blend sweater', 119.99, '/placeholder.svg?height=400&width=400', 'Tops', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Navy', 'Gray', 'Burgundy'], 40),
  ('Chino Pants', 'Classic chino pants for any occasion', 69.99, '/placeholder.svg?height=400&width=400', 'Bottoms', ARRAY['28', '30', '32', '34', '36'], ARRAY['Khaki', 'Navy', 'Black'], 80),
  ('Running Shoes', 'High-performance running shoes', 129.99, '/placeholder.svg?height=400&width=400', 'Shoes', ARRAY['7', '8', '9', '10', '11'], ARRAY['Black', 'Blue', 'Red'], 45)
ON CONFLICT DO NOTHING;

USE perfume_catalog;

INSERT INTO brands (id, name, country) VALUES
  (1, 'Chanel', 'França'),
  (2, 'Dior', 'França'),
  (3, 'Natura', 'Brasil'),
  (4, 'O Boticário', 'Brasil');

INSERT INTO perfumes (name, release_year, brand_id) VALUES
  ('Chanel No. 5', 1921, 1),
  ('Coco Mademoiselle', 2001, 1),
  ('J''adore', 1999, 2),
  ('Sauvage', 2015, 2),
  ('Kaiak', 1996, 3),
  ('Malbec', 2004, 4);

INSERT INTO users (name, email, password_hash, role) VALUES
  ('Admin', 'admin@email.com', '$2b$10$Qm9ZbW4xVnR3c2Jhc2UxMu7vBBghOx/sp/K32OEpgG7uPOhAawKgy', 'admin');
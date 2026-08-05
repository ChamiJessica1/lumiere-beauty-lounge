-- Lumière Beauty Lounge — database schema + seed data
-- Run against an empty `lumiere_db` database (name must match DB_NAME in .env):
--   mysql -h <host> -P <port> -u <user> -p lumiere_db < backend/db/schema.sql

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category ENUM('face', 'nails', 'body', 'hair') NOT NULL,
  description TEXT NOT NULL,
  duration INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  service_id VARCHAR(60) NOT NULL,
  booking_date DATE NOT NULL,
  booking_time VARCHAR(20) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_service FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT,
  UNIQUE KEY uniq_service_slot (service_id, booking_date, booking_time)
);

-- Seed catalog (matches the original hard-coded service list). Feel free to
-- edit/remove any of these afterwards from the admin dashboard.
INSERT INTO services (id, name, category, description, duration, price, image) VALUES
  ('signature-facial', 'Signature Facial', 'face', 'A deeply restorative facial tailored to your skin''s needs.', 60, 90.00, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'),
  ('deep-cleanse', 'Deep Cleanse', 'face', 'Purifying treatment that detoxifies and refreshes the skin.', 45, 70.00, 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80'),
  ('hydra-plump', 'Hydra-Plump Infusion', 'face', 'Intense hydration to restore a plump, dewy glow.', 50, 85.00, 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'),
  ('gel-manicure', 'Gel Manicure', 'nails', 'Long-lasting, high-shine gel finish with meticulous care.', 45, 45.00, 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80'),
  ('luxury-pedicure', 'Luxury Pedicure', 'nails', 'A pampering soak, scrub, and polish for weary feet.', 60, 55.00, 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80'),
  ('full-body-massage', 'Full Body Massage', 'body', 'A relaxing full-body massage to release tension.', 90, 120.00, 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'),
  ('hot-stone', 'Hot Stone Therapy', 'body', 'Warm stones melt away deep-seated muscle tension.', 75, 110.00, 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80'),
  ('luxury-waxing', 'Luxury Waxing', 'body', 'Gentle, precise waxing for smooth, radiant skin.', 30, 40.00, 'https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?auto=format&fit=crop&w=800&q=80'),
  ('signature-blowout', 'Signature Blowout', 'hair', 'A voluminous, salon-perfect blowout that lasts.', 45, 50.00, 'https://images.unsplash.com/photo-1619218533116-f050e7d91d91?auto=format&fit=crop&w=800&q=80'),
  ('keratin-treatment', 'Keratin Treatment', 'hair', 'Smoothing keratin therapy for sleek, frizz-free hair.', 120, 150.00, 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=80'),
  ('classic-manicure', 'Classic Manicure', 'nails', 'Shape, cuticle care, and a polish of your choice for a clean, timeless look.', 30, 30.00, 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80'),
  ('french-manicure', 'French Manicure', 'nails', 'The classic soft nude base with a crisp, elegant white tip.', 40, 38.00, 'https://images.unsplash.com/photo-1735264143075-9694eb02ad86?auto=format&fit=crop&w=800&q=80'),
  ('nail-art-design', 'Nail Art Design', 'nails', 'Custom hand-painted designs and accents for a one-of-a-kind manicure.', 60, 55.00, 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80'),
  ('acrylic-extensions', 'Acrylic Extensions', 'nails', 'Full-set sculpted acrylic extensions for added length and durability.', 75, 65.00, 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=800&q=80'),
  ('gel-removal-care', 'Gel Removal & Care', 'nails', 'Gentle soak-off removal followed by a nourishing cuticle and hand treatment.', 30, 25.00, 'https://images.unsplash.com/photo-1690749138086-7422f71dc159?auto=format&fit=crop&w=800&q=80')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- To make an existing user an admin (after they've signed up normally):
--   UPDATE users SET role = 'admin' WHERE email = 'you@example.com';

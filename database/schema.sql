CREATE DATABASE IF NOT EXISTS stockify CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE stockify;

CREATE TABLE IF NOT EXISTS users (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL,
 role ENUM('ADMIN','STAFF') NOT NULL DEFAULT 'STAFF', is_active BOOLEAN NOT NULL DEFAULT TRUE,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS categories (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE,
 description TEXT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS products (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(180) NOT NULL,
 sku VARCHAR(64) NOT NULL UNIQUE, category_id BIGINT UNSIGNED NOT NULL,
 description TEXT NULL, purchase_price DECIMAL(12,2) NOT NULL DEFAULT 0,
 selling_price DECIMAL(12,2) NOT NULL DEFAULT 0, current_stock INT UNSIGNED NOT NULL DEFAULT 0,
 minimum_stock INT UNSIGNED NOT NULL DEFAULT 0, unit VARCHAR(30) NOT NULL DEFAULT 'pcs',
 is_archived BOOLEAN NOT NULL DEFAULT FALSE,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_products_category(category_id), INDEX idx_products_low_stock(is_archived,current_stock,minimum_stock),
 CONSTRAINT fk_products_category FOREIGN KEY(category_id) REFERENCES categories(id) ON UPDATE CASCADE ON DELETE RESTRICT
);
CREATE TABLE IF NOT EXISTS stock_transactions (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, product_id BIGINT UNSIGNED NOT NULL,
 user_id BIGINT UNSIGNED NOT NULL, type ENUM('STOCK_IN','STOCK_OUT') NOT NULL,
 quantity INT UNSIGNED NOT NULL, notes VARCHAR(500) NULL,
 transaction_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_transactions_date(transaction_date), INDEX idx_transactions_product_date(product_id,transaction_date),
 INDEX idx_transactions_user(user_id),
 CONSTRAINT chk_transaction_quantity CHECK(quantity > 0),
 CONSTRAINT fk_transactions_product FOREIGN KEY(product_id) REFERENCES products(id) ON UPDATE CASCADE ON DELETE RESTRICT,
 CONSTRAINT fk_transactions_user FOREIGN KEY(user_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE RESTRICT
);
CREATE TABLE IF NOT EXISTS activity_logs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id BIGINT UNSIGNED NOT NULL,
 action VARCHAR(40) NOT NULL, entity_type VARCHAR(40) NOT NULL, entity_id BIGINT UNSIGNED NULL,
 details TEXT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_activity_entity(entity_type,entity_id), INDEX idx_activity_created(created_at),
 CONSTRAINT fk_activity_user FOREIGN KEY(user_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE RESTRICT
);

INSERT IGNORE INTO categories(name,description) VALUES
 ('Beverages','Packaged drinks and beverage supplies'),('Pantry','Shelf stable food and ingredients'),('Supplies','Store and office supplies');
INSERT IGNORE INTO products(name,sku,category_id,description,purchase_price,selling_price,current_stock,minimum_stock,unit)
 SELECT 'Arabica Coffee Beans 1kg','BEV-COF-001',id,'Single origin roasted coffee beans',12.50,18.99,24,8,'bag' FROM categories WHERE name='Beverages';
INSERT IGNORE INTO products(name,sku,category_id,description,purchase_price,selling_price,current_stock,minimum_stock,unit)
 SELECT 'Sparkling Water 330ml','BEV-WAT-002',id,'Sparkling mineral water can',0.45,1.20,96,24,'can' FROM categories WHERE name='Beverages';
INSERT IGNORE INTO products(name,sku,category_id,description,purchase_price,selling_price,current_stock,minimum_stock,unit)
 SELECT 'Extra Virgin Olive Oil 500ml','PAN-OIL-003',id,'Cold pressed olive oil',6.20,10.50,14,6,'bottle' FROM categories WHERE name='Pantry';



CREATE DATABASE IF NOT EXISTS granat;
USE granat;

-- 1. Таблица пользователей (Пациенты и Админы)
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(150) UNIQUE, 
  password_hash VARCHAR(255) NOT NULL, 
  role ENUM('patient', 'admin') NOT NULL DEFAULT 'patient',
  consent_at DATETIME, -- Согласие на обработку персональных данных
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Таблица врачей
CREATE TABLE doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  specialization VARCHAR(100) NOT NULL,
  experience_years INT,
  description TEXT,
  photo_url VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE ,
   email VARCHAR(150) UNIQUE, 
  password_hash VARCHAR(255)
);

-- 3. Таблица услуг
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  duration_min INT DEFAULT 60,
  category VARCHAR(80),
  is_active BOOLEAN DEFAULT TRUE
);

-- 4. Связь "Врач - Услуга" 
CREATE TABLE doctor_services (
  doctor_id INT NOT NULL,
  service_id INT NOT NULL,
  PRIMARY KEY (doctor_id, service_id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- 5. Расписание врачей
CREATE TABLE schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT NOT NULL,
  weekday INT NOT NULL, 
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
  CHECK (weekday BETWEEN 1 AND 7),
  CHECK (end_time > start_time)
);

-- 6. Записи на прием
CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT, 
  doctor_id INT NOT NULL,
  service_id INT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  patient_name VARCHAR(100) NOT NULL,
  patient_phone VARCHAR(20) NOT NULL,
  comment VARCHAR(500),
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  consent_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE RESTRICT,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT
);

-- 7. Отзывы
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  doctor_id INT,
  rating INT NOT NULL,
  text TEXT NOT NULL,
  status ENUM('pending', 'published', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL,
  CHECK (rating BETWEEN 1 AND 5)
);

-- 8. Документы (Лицензии и сертификаты)
CREATE TABLE documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT,
  type ENUM('license', 'certificate') NOT NULL,
  title VARCHAR(150) NOT NULL,
  description VARCHAR(500),
  file_url VARCHAR(255) NOT NULL,
  
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL
);

-- изменение ролей
ALTER TABLE users MODIFY role
  ENUM('patient','doctor','clinic_admin','site_admin')
  NOT NULL DEFAULT 'patient';


-- доктор теперь имеет роль в таблице пользователей
ALTER TABLE doctors
  ADD COLUMN user_id INT UNIQUE,
  ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  DROP COLUMN email,
  DROP COLUMN password_hash;
  
  -- добавление записи по звонку
  ALTER TABLE appointments
  ADD COLUMN created_by INT NULL,
  ADD FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  MODIFY status ENUM('pending','confirmed','cancelled','completed','no_show')
    NOT NULL DEFAULT 'pending',
  ADD INDEX idx_doctor_date (doctor_id, appointment_date);
  
  -- Журнал действий (audit_log: кто, что, когда изменил)
  CREATE TABLE audit_log (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  action VARCHAR(50) NOT NULL,
  entity VARCHAR(50) NOT NULL,
  entity_id INT NULL,
  details JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_entity (entity, entity_id)
);
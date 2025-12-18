CREATE DATABASE IF NOT EXISTS hospital_management;
USE hospital_management;

-- ============================
-- 1. DROP EXISTING TABLES (Safely drops tables in the correct order to avoid foreign key errors)
-- ============================
DROP TABLE IF EXISTS billing;
DROP TABLE IF EXISTS medical_records;
DROP TABLE IF EXISTS medicines; -- Clean up if exists
DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS lab_tests;
DROP TABLE IF EXISTS rooms;
DROP TABLE IF EXISTS patients;
DROP TABLE IF EXISTS doctors;

-- ============================
-- 2. CREATE TABLES (DDL - Corrected for MySQL)
-- ============================

-- DOCTORS Table
CREATE TABLE doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    specialization VARCHAR(50),
    qualification VARCHAR(50),
    phone VARCHAR(20),
    room_no VARCHAR(10)
);

-- PATIENTS Table
CREATE TABLE patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(10),
    address VARCHAR(255),
    phone VARCHAR(20),
    emergency_contact VARCHAR(20),
    blood_group VARCHAR(5)
);

-- ROOMS Table
CREATE TABLE rooms (
    room_id INT AUTO_INCREMENT PRIMARY KEY,
    room_type VARCHAR(50) NOT NULL,
    capacity INT,
    status VARCHAR(50) NOT NULL, -- e.g., 'Available', 'Occupied', 'Maintenance'
    charge_per_day NUMERIC(10, 2)
);

-- APPOINTMENTS Table
CREATE TABLE appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    status VARCHAR(50), -- e.g., 'Scheduled', 'Completed', 'Cancelled'
    notes TEXT,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

-- MEDICAL_RECORDS Table
CREATE TABLE medical_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    diagnosis TEXT NOT NULL,
    treatment TEXT,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

-- BILLING Table
CREATE TABLE billing (
    bill_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    status VARCHAR(50), -- e.g., 'Paid', 'Unpaid', 'Pending'
    bill_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
);

-- LAB_TESTS Table
CREATE TABLE lab_tests (
    test_id INT AUTO_INCREMENT PRIMARY KEY,
    test_name VARCHAR(100) NOT NULL,
    description TEXT,
    cost NUMERIC(10, 2) NOT NULL
);


-- ============================
-- 3. INSERT SAMPLE DATA (DML)
-- ============================

-- DOCTORS
INSERT INTO doctors (full_name, email, specialization, qualification, phone, room_no) VALUES
('Dr. Ali Khan', 'ali.khan@hms.com', 'Cardiologist', 'MBBS, FCPS', '03001234567', 'Room-101'),
('Dr. Sarah Smith', 'sarah@hms.com', 'Pediatrician', 'MBBS, MD', '03007654321', 'Room-102'),
('Dr. Usman Tariq', 'usman@hms.com', 'Neurologist', 'MBBS, FCPS', '03009876543', 'Room-103'),
('Dr. Nadia Hussain', 'nadia@hms.com', 'Gynecologist', 'MBBS, MD', '03111234567', 'Room-104'),
('Dr. Bilal Ahmed', 'bilal.ahmed@hms.com', 'Orthopedic', 'MBBS, FCPS', '03221234567', 'Room-105'),
('Dr. Ayesha Iqbal', 'ayesha.iqbal@hms.com', 'Dermatologist', 'MBBS, MD', '03331234567', 'Room-106'),
('Dr. Imran Malik', 'imran.malik@hms.com', 'ENT', 'MBBS, FCPS', '03441234567', 'Room-107'),
('Dr. Sana Javed', 'sana.javed@hms.com', 'Ophthalmologist', 'MBBS, MD', '03551234567', 'Room-108'),
('Dr. Kamran Shah', 'kamran.shah@hms.com', 'Psychiatrist', 'MBBS, FCPS', '03661234567', 'Room-109'),
('Dr. Hina Riaz', 'hina.riaz@hms.com', 'General Surgeon', 'MBBS, FCPS', '03771234567', 'Room-110');

-- PATIENTS
INSERT INTO patients (full_name, date_of_birth, gender, address, phone, emergency_contact, blood_group) VALUES
('Ahmed Ali', '1998-05-11', 'Male', 'Lahore', '03211234567', '03000000000', 'A+'),
('Sara Khan', '2002-10-23', 'Female', 'Karachi', '03331112223', '03001111111', 'O-'),
('Bilal Aslam', '1995-03-15', 'Male', 'Islamabad', '03441234567', '03110000000', 'B+'),
('Hina Shah', '2000-07-20', 'Female', 'Multan', '03551234567', '03220000000', 'AB+'),
('Usman Iqbal', '1988-01-12', 'Male', 'Peshawar', '03661234567', '03330000000', 'O+'),
('Ayesha Tariq', '1997-12-05', 'Female', 'Faisalabad', '03771234567', '03440000000', 'A-'),
('Imran Malik', '1992-09-17', 'Male', 'Sialkot', '03881234567', '03550000000', 'B-'),
('Nadia Riaz', '2001-11-11', 'Female', 'Quetta', '03991234567', '03660000000', 'O-'),
('Kamran Shah', '1985-06-25', 'Male', 'Hyderabad', '03101234567', '03770000000', 'AB-'),
('Sana Javed', '1999-08-30', 'Female', 'Rawalpindi', '03221234567', '03880000000', 'A+');

-- ROOMS
INSERT INTO rooms (room_type, capacity, status, charge_per_day) VALUES
('General', 4, 'Available', 500.00),
('Private', 1, 'Occupied', 2000.00),
('ICU', 1, 'Available', 5000.00),
('General', 3, 'Available', 450.00),
('Private', 1, 'Occupied', 1800.00),
('ICU', 2, 'Available', 5200.00),
('General', 5, 'Available', 400.00),
('Private', 1, 'Available', 2200.00),
('ICU', 1, 'Maintenance', 5000.00),
('General', 2, 'Occupied', 550.00);

-- APPOINTMENTS (Scheduled across the work week: Dec 8, 2025 - Dec 12, 2025)
INSERT INTO appointments (patient_id, doctor_id, appointment_date, status, notes) VALUES
(1, 1, '2025-12-08 10:00:00', 'Scheduled', 'Regular checkup'),         -- Monday
(2, 2, '2025-12-08 14:00:00', 'Scheduled', 'Fever check'),             -- Monday
(3, 3, '2025-12-09 09:15:00', 'Scheduled', 'Migraine consultation'),     -- Tuesday
(4, 4, '2025-12-09 11:30:00', 'Completed', 'Pregnancy follow-up'),       -- Tuesday
(5, 5, '2025-12-10 12:00:00', 'Scheduled', 'Knee pain'),               -- Wednesday
(6, 6, '2025-12-10 15:00:00', 'Cancelled', 'Skin rash consultation'),    -- Wednesday
(7, 7, '2025-12-11 10:30:00', 'Scheduled', 'Ear infection'),           -- Thursday
(8, 8, '2025-12-11 13:30:00', 'Completed', 'Eye checkup'),             -- Thursday
(9, 9, '2025-12-12 09:45:00', 'Scheduled', 'Depression consultation'),    -- Friday
(10, 10, '2025-12-12 11:00:00', 'Scheduled', 'Post-surgery follow-up');  -- Friday

-- MEDICAL_RECORDS
INSERT INTO medical_records (patient_id, doctor_id, diagnosis, treatment) VALUES
(1, 1, 'Hypertension', 'Prescribed medications'),
(2, 2, 'Fever and cold', 'Paracetamol and rest'),
(3, 3, 'Migraine', 'Painkillers'),
(4, 4, 'Pregnancy follow-up', 'Routine checkup'),
(5, 5, 'Knee injury', 'Physiotherapy'),
(6, 6, 'Skin allergy', 'Topical cream'),
(7, 7, 'Ear infection', 'Antibiotics'),
(8, 8, 'Myopia', 'Prescription glasses'),
(9, 9, 'Depression', 'Counseling and therapy'),
(10, 10, 'Post-surgery recovery', 'Daily monitoring');

-- BILLING
INSERT INTO billing (patient_id, total_amount, status) VALUES
(1, 5000.00, 'Paid'),
(2, 2000.00, 'Unpaid'),
(3, 3500.00, 'Paid'),
(4, 4500.00, 'Paid'),
(5, 3000.00, 'Unpaid'),
(6, 1500.00, 'Paid'),
(7, 2200.00, 'Unpaid'),
(8, 4000.00, 'Paid'),
(9, 6000.00, 'Unpaid'),
(10, 2500.00, 'Paid');

-- LAB_TESTS
INSERT INTO lab_tests (test_name, description, cost) VALUES
('ECG', 'Electrocardiogram', 1000.00),
('X-Ray', 'Chest X-Ray', 2000.00),
('CBC', 'Complete Blood Count', 1500.00),
('MRI', 'Magnetic Resonance Imaging', 8000.00),
('Ultrasound', 'Abdominal Ultrasound', 2500.00),
('Blood Sugar', 'Fasting Blood Sugar', 500.00),
('Lipid Profile', 'Cholesterol Test', 1200.00),
('Urine Test', 'Routine Urinalysis', 300.00),
('CT Scan', 'Head CT Scan', 7000.00),
('COVID-19 Test', 'PCR Test', 1500.00);

-- ============================
-- 4. CHECK DATA
-- ============================
SELECT * FROM doctors;
SELECT * FROM patients;
SELECT * FROM rooms;
SELECT * FROM appointments;
SELECT * FROM medical_records;
SELECT * FROM billing;
SELECT * FROM lab_tests;

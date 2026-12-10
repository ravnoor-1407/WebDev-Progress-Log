-- Creating a new database
CREATE DATABASE universityDB;

-- Selecting the newly created database
USE universityDB;

-- Creating a new table for faculty
CREATE TABLE faculty (
    faculty_id INT PRIMARY KEY,
    faculty_name VARCHAR(100) NOT NULL,
    department VARCHAR(50),
    designation VARCHAR(50)
);

-- Inserting values into faculty table
INSERT INTO faculty
VALUES
(101, 'Dr. Rajesh Kumar', 'CSE', 'Professor'),
(102, 'Dr. Priya Sharma', 'CSE', 'Associate Professor'),
(103, 'Dr. Aman Gupta', 'AI & ML', 'Assistant Professor'),
(104, 'Dr. Neha Singh', 'ECE', 'Professor');

-- Creating a new table for students
CREATE TABLE students (
    reg_no INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    program VARCHAR(50),
    cgpa FLOAT,
    faculty_id INT,
    FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id)
);

-- Inserting values into students table
INSERT INTO students
VALUES
(12502868, 'Simran Kaur', 'BTech CSE', 9.42, 101),
(12506761, 'Niharika Sharma', 'BTech CSE', 8.35, 102),
(12505889, 'Ravnoor Kaur', 'BTech CSE', 8.55, 101),
(12509853, 'Krishant Thakur', 'BTech AI & ML', 9.10, 103),
(12506041, 'Mohabbatpal Singh Chahal', 'BTech ECE', 8.45, 104);

-- Display Students Table
SELECT * FROM students;

-- Display Faculty Table
SELECT * FROM faculty;

CREATE TABLE courses (
	course_id VARCHAR(10) PRIMARY KEY,
	course_name VARCHAR(100) NOT NULL,
	credits INT DEFAULT 4
);

INSERT INTO courses
VALUES
('INT108', 'Database Management Systems', 4),
('CSE276', 'AI Foundations', 3);

CREATE TABLE enrollments (
	enroll_id INT PRIMARY KEY,
	reg_no INT,
	course_id VARCHAR(10),
	FOREIGN KEY (reg_no) REFERENCES students(reg_no),
	FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

INSERT INTO enrollments
VALUES
(1, 12502868, 'CSE276'),
(2, 12506761, 'CSE276'),
(3, 12505889, 'INT108'),
(4, 12509853, 'INT108'),
(5, 12506041, 'CSE276');

-- WHERE Clause Implementation 
SELECT reg_no, name, cgpa
FROM students
WHERE program = 'BTech CSE';

-- WHERE Clause using Comparison and Logical AND
SELECT reg_no, name, cgpa
FROM students
WHERE program = 'BTech CSE' AND cgpa >= 8.50;

-- WHERE Clause Using Logical (`OR`, `NOT`) Operators
SELECT reg_no, name, cgpa
FROM students
WHERE cgpa > 9.0 OR NOT program = 'BTech CSE';

-- WHERE Clause using Arithmetic Operator for converting 10-point CGPA to Percentage
SELECT name, cgpa, ROUND(cgpa * 10, 1) AS percentage
FROM students
WHERE (cgpa * 10) >= 85;

-- LIMIT Clause (TOP is used in SQL Server)
SELECT TOP 3 reg_no, name, cgpa FROM students;

-- BETWEEN and IN operators
SELECT name, program, cgpa
FROM students
WHERE cgpa BETWEEN 8.30 AND 9.10
AND program IN ('BTech CSE', 'BTech ECE');

-- LIKE Operator
 SELECT name, program FROM students WHERE name LIKE '%Kaur';
 
-- IS NULL Operator
SELECT reg_no, name, cgpa FROM students WHERE cgpa IS NULL;

-- ORDER BY Operator
SELECT TOP 3 name, program, cgpa
FROM students
WHERE cgpa IS NOT NULL
ORDER BY cgpa DESC;

-- Aggregate Functions
SELECT
    COUNT(*) AS total_rows,
    COUNT(cgpa) AS graded_students,
    ROUND(SUM(cgpa), 2) AS sum_cgpa,
	ROUND(AVG(cgpa), 2) AS avg_cgpa,
	MAX(cgpa) AS highest_cgpa,
	MIN(cgpa) AS lowest_cgpa
FROM students;

-- GROUP BY Clause
SELECT
	program,
	COUNT(*) AS student_count,
	ROUND(AVG(cgpa), 2) AS avg_cgpa,
	MAX(cgpa) AS top_cgpa
FROM students
GROUP BY program;

-- HAVING Clause 
SELECT
	program,
	COUNT(*) AS student_count,
	ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM students
GROUP BY program
HAVING AVG(cgpa) >= 8.40;

-- Update the table 
UPDATE students
SET cgpa = 9.25
WHERE reg_no = 12505889;

-- DELETE: remove a specific enrollment record
DELETE FROM enrollments
WHERE enroll_id = 5;

-- ALTER: add a column to the courses table
ALTER TABLE courses
ADD course_level VARCHAR(20) DEFAULT 'Undergraduate';

-- TRUNCATE: remove all remaining enrollment records
-- This keeps the table structure but permanently removes its rows.
TRUNCATE TABLE enrollments;
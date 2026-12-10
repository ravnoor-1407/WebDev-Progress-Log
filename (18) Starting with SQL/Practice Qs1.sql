-- Practice Question 1

-- Create a database for your school
CREATE DATABASE IF NOT EXISTS school;
USE school;

-- Create and populate the Teacher table.
CREATE TABLE Teacher (
    id INT,
    name VARCHAR(50),
    subject VARCHAR(50),
    salary INT
);

INSERT INTO Teacher (id, name, subject, salary) VALUES
    (23, 'ajay', 'math', 50000),
    (47, 'bharat', 'english', 60000),
    (18, 'chetan', 'chemistry', 45000),
    (9, 'divya', 'physics', 75000);

-- (a) Select teachers whose salary is more than 55K.
SELECT *
FROM Teacher
WHERE salary > 55000;

-- (b) Rename the salary column to ctc.
ALTER TABLE Teacher
RENAME COLUMN salary TO ctc;

-- (c) Give every teacher a 25% increment and add a city column.
UPDATE Teacher
SET ctc = ctc * 1.25;

ALTER TABLE Teacher
ADD COLUMN city VARCHAR(50) DEFAULT 'Gurgaon';

-- (d) Delete the salary/ctc column.
ALTER TABLE Teacher
DROP COLUMN ctc;


-- Practice Question 2

-- Create and populate the Student table.
CREATE TABLE Student (
    roll_no INT,
    name VARCHAR(50),
    city VARCHAR(50),
    marks INT
);

INSERT INTO Student (roll_no, name, city, marks) VALUES
    (110, 'adam', 'Delhi', 76),
    (108, 'bob', 'Mumbai', 65),
    (124, 'casey', 'Pune', 94),
    (112, 'duke', 'Pune', 80);

-- (a) Select students who scored 75 or more.
SELECT *
FROM Student
WHERE marks >= 75;

-- (b) Find all distinct cities represented by the students.
SELECT DISTINCT city
FROM Student;

-- (c) Find the maximum marks for each city.
SELECT city, MAX(marks) AS maximum_marks
FROM Student
GROUP BY city;

-- (d) Find the average marks of the class.
SELECT AVG(marks) AS average_marks
FROM Student;

-- (e) Add a grade column and assign grades based on marks.
ALTER TABLE Student
ADD COLUMN grade VARCHAR(1);

UPDATE Student
SET grade = CASE
    WHEN marks > 80 THEN 'O'
    WHEN marks >= 70 THEN 'A'
    WHEN marks >= 60 THEN 'B'
END;

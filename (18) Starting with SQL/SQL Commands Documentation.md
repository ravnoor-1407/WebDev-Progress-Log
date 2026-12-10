# SQL Commands Documentation & Terminal Visual Guide

> A hands-on, command-by-command reference companion to [SQL Basics Documentation.txt](./SQL%20Basics%20Documentation.txt) and [SQL Commands.sql](./SQL%20Commands.sql).  
> Every section includes a **textual explanation**, **syntax**, **terminal command (`mysql>`)**, and **visualized output**.



## 1. CREATE DATABASE

### Explanation
`CREATE DATABASE` is a **DDL (Data Definition Language)** command used to create a new, empty database container on your database server (such as MySQL). Inside this database, you will later create tables to store structured data.

- Adding `IF NOT EXISTS` prevents an error if a database with the same name already exists.
- Database names are usually written without spaces (e.g., `universityDB`).

**Syntax:**
```sql
CREATE DATABASE database_name;
CREATE DATABASE IF NOT EXISTS database_name;
```

### Terminal & Output Visualization

```text
mysql> CREATE DATABASE universityDB;
Query OK, 1 row affected (0.01 sec)

mysql> CREATE DATABASE IF NOT EXISTS universityDB;
Query OK, 1 row affected, 1 warning (0.00 sec)

mysql> SHOW DATABASES;
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| sys                |
| universityDB       |
+--------------------+
5 rows in set (0.00 sec)
```

> **What happened?** `universityDB` is now created and appears in the server's database list. Using `IF NOT EXISTS` on the second command avoided a crash and produced a harmless warning instead.

---

## 2. USE DATABASE

### Explanation
A database server can hold many databases at once. Before creating tables or querying data, you must tell SQL **which database you want to work inside**. The `USE` command selects that database as your active workspace for the current session.

**Syntax:**
```sql
USE database_name;
```

### Terminal & Output Visualization

```text
mysql> USE universityDB;
Database changed

mysql> SELECT DATABASE();
+--------------+
| DATABASE()   |
+--------------+
| universityDB |
+--------------+
1 row in set (0.00 sec)
```

> **What happened?** `Database changed` confirms that all upcoming table creations and queries will run inside `universityDB`. Calling `SELECT DATABASE();` verifies the currently active database.

---

## 3. CREATE TABLE

### Explanation
`CREATE TABLE` defines the **schema (structure)** of a table inside the active database. You specify the table name, each column name, its **data type** (e.g., `INT`, `VARCHAR`, `FLOAT`), and optional **column constraints** (rules for valid data).

Common SQL data types & basic constraints:
- `INT` — whole numbers (e.g., `12505889`)
- `VARCHAR(n)` — variable-length text up to `n` characters (e.g., `"Ravnoor Kaur"`)
- `FLOAT` / `DECIMAL(p, s)` — decimal numbers (e.g., `8.55`)
- `NOT NULL` — column cannot be left empty (`NULL`)
- `UNIQUE` — every value in the column must be distinct
- `DEFAULT value` — assigns a fallback value if none is provided
- `CHECK (condition)` — enforces a custom condition (e.g., `cgpa <= 10`)

**Syntax:**
```sql
CREATE TABLE table_name (
    column1 datatype constraint,
    column2 datatype constraint,
    ...
);
```

### Terminal & Output Visualization

```text
mysql> CREATE TABLE students (
    ->     reg_no INT PRIMARY KEY,
    ->     name VARCHAR(100) NOT NULL,
    ->     program VARCHAR(50),
    ->     cgpa FLOAT
    -> );
Query OK, 0 rows affected (0.03 sec)

mysql> DESC students;
+---------+--------------+------+-----+---------+-------+
| Field   | Type         | Null | Key | Default | Extra |
+---------+--------------+------+-----+---------+-------+
| reg_no  | int          | NO   | PRI | NULL    |       |
| name    | varchar(100) | NO   |     | NULL    |       |
| program | varchar(50)  | YES  |     | NULL    |       |
| cgpa    | float        | YES  |     | NULL    |       |
+---------+--------------+------+-----+---------+-------+
4 rows in set (0.00 sec)
```

> **What happened?** The `students` table now exists with 4 columns. `DESC students;` (Describe) visualizes the table's structure: `reg_no` is a Primary Key (`PRI`, `Null = NO`), `name` cannot be `NULL`, while `program` and `cgpa` allow `NULL`.

---

## 4. INSERT INTO TABLE

### Explanation
`INSERT INTO` is a **DML (Data Manipulation Language)** command used to add new rows (records) into an existing table.

There are two common ways to insert data:
1. **All columns in order:** Omit column names and provide values matching every column in the exact order defined by `CREATE TABLE`.
2. **Specific columns:** List the target column names explicitly. Any omitted column that allows `NULL` (or has a `DEFAULT`) automatically gets `NULL` or its default value.

You can also insert **multiple rows** in a single query by separating row tuples with commas.

**Syntax:**
```sql
-- All columns
INSERT INTO table_name VALUES (val1, val2, ...), (val1, val2, ...);

-- Specific columns
INSERT INTO table_name (col1, col2) VALUES (val1, val2);
```

### Terminal & Output Visualization

```text
mysql> INSERT INTO students
    -> VALUES
    -> (12505889, 'Ravnoor Kaur', 'BTech CSE', 8.55),
    -> (12502868, 'Simran Kaur', 'BTech CSE', 9.42),
    -> (12506761, 'Niharika Sharma', 'BTech CSE', 8.35),
    -> (12503110, 'Rohan Verma', 'BTech AI & ML', 7.80),
    -> (12504205, 'Ananya Iyer', 'BTech AI & ML', 9.10),
    -> (12507340, 'Kabir Singh', 'BTech ECE', 6.95),
    -> (12508115, 'Meera Nair', 'BTech ECE', 8.90);
Query OK, 7 rows affected (0.01 sec)
Records: 7  Duplicates: 0  Warnings: 0

mysql> INSERT INTO students (reg_no, name, program)
    -> VALUES (12509012, 'Aarav Mehta', 'BTech AI & ML');
Query OK, 1 row affected (0.00 sec)
```

**Resulting Table State (`SELECT * FROM students;`):**
```text
+----------+-----------------+---------------+------+
| reg_no   | name            | program       | cgpa |
+----------+-----------------+---------------+------+
| 12502868 | Simran Kaur     | BTech CSE     | 9.42 |
| 12503110 | Rohan Verma     | BTech AI & ML |  7.8 |
| 12504205 | Ananya Iyer     | BTech AI & ML |  9.1 |
| 12505889 | Ravnoor Kaur    | BTech CSE     | 8.55 |
| 12506761 | Niharika Sharma | BTech CSE     | 8.35 |
| 12507340 | Kabir Singh     | BTech ECE     | 6.95 |
| 12508115 | Meera Nair      | BTech ECE     |  8.9 |
| 12509012 | Aarav Mehta     | BTech AI & ML | NULL |
+----------+-----------------+---------------+------+
8 rows in set (0.00 sec)
```

> **What happened?** 8 student records are now stored. Notice `Aarav Mehta` (`12509012`) has `NULL` for `cgpa` because `cgpa` was omitted in the second `INSERT`. (Rows appear ordered by `reg_no` because `PRIMARY KEY` builds a clustered index in MySQL.)

---

## 5. Key Constraints: PRIMARY KEY & FOREIGN KEY

### Explanation
Keys are rules that uniquely identify records and connect related tables while protecting **data integrity**.

1. **`PRIMARY KEY`**:
   - Uniquely identifies every row in a table.
   - Must be **unique** (no duplicates) and **`NOT NULL`** (cannot be empty).
   - A table can have **only one** primary key (though it can span multiple columns as a composite key).
   - Example: `reg_no` in `students`.

2. **`FOREIGN KEY`**:
   - A column (or set of columns) in one table (the **child table**) that references the `PRIMARY KEY` in another table (the **parent table**).
   - Enforces **referential integrity**: you cannot insert an ID in the child table unless that ID already exists in the parent table.
   - Prevents orphan/invalid links across tables.

**Syntax:**
```sql
CREATE TABLE child_table (
    id INT PRIMARY KEY,
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES parent_table(id)
);
```

### Terminal & Output Visualization

Let's create a `courses` table and an `enrollments` table that links `students` and `courses` using `FOREIGN KEY` constraints:

```text
mysql> CREATE TABLE courses (
    ->     course_id VARCHAR(10) PRIMARY KEY,
    ->     course_name VARCHAR(100) NOT NULL,
    ->     credits INT DEFAULT 4
    -> );
Query OK, 0 rows affected (0.02 sec)

mysql> INSERT INTO courses VALUES
    -> ('CS101', 'Database Management Systems', 4),
    -> ('AI201', 'Machine Learning Basics', 4);
Query OK, 2 rows affected (0.00 sec)

mysql> CREATE TABLE enrollments (
    ->     enroll_id INT PRIMARY KEY,
    ->     reg_no INT,
    ->     course_id VARCHAR(10),
    ->     FOREIGN KEY (reg_no) REFERENCES students(reg_no),
    ->     FOREIGN KEY (course_id) REFERENCES courses(course_id)
    -> );
Query OK, 0 rows affected (0.03 sec)

mysql> INSERT INTO enrollments VALUES
    -> (1, 12505889, 'CS101'),
    -> (2, 12502868, 'CS101'),
    -> (3, 12504205, 'AI201');
Query OK, 3 rows affected (0.01 sec)

mysql> SELECT * FROM enrollments;
+-----------+----------+-----------+
| enroll_id | reg_no   | course_id |
+-----------+----------+-----------+
|         1 | 12505889 | CS101     |
|         2 | 12502868 | CS101     |
|         3 | 12504205 | AI201     |
+-----------+----------+-----------+
3 rows in set (0.00 sec)
```

**What happens when you break a key constraint?**
```text
-- 1. Violating PRIMARY KEY (duplicate reg_no)
mysql> INSERT INTO students VALUES (12505889, 'Duplicate Student', 'BTech CSE', 7.5);
ERROR 1062 (23000): Duplicate entry '12505889' for key 'students.PRIMARY'

-- 2. Violating FOREIGN KEY (reg_no 99999999 does not exist in students)
mysql> INSERT INTO enrollments VALUES (4, 99999999, 'CS101');
ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails
(`universitydb`.`enrollments`, CONSTRAINT `enrollments_ibfk_1` FOREIGN KEY (`reg_no`) REFERENCES `students` (`reg_no`))
```

> **Visual Relationship:**
> ```text
> students (Parent)               enrollments (Child)             courses (Parent)
> +--------+----------+           +-----------+--------+------+   +-----------+-------------+
> | reg_no | name     | <-------- | enroll_id | reg_no | c_id | ->| course_id | course_name |
> +--------+----------+           +-----------+--------+------+   +-----------+-------------+
> ```

---

## 6. SELECT Command

### Explanation
`SELECT` is a **DQL (Data Query Language)** command used to retrieve and view data from one or more tables without modifying the stored data.

- `SELECT *` fetches **all columns**.
- `SELECT col1, col2` fetches **only the specified columns**.
- `SELECT DISTINCT col` removes **duplicate values** from the result.

**Syntax:**
```sql
SELECT * FROM table_name;
SELECT col1, col2 FROM table_name;
SELECT DISTINCT col1 FROM table_name;
```

### Terminal & Output Visualization

```text
mysql> SELECT name, cgpa FROM students;
+-----------------+------+
| name            | cgpa |
+-----------------+------+
| Simran Kaur     | 9.42 |
| Rohan Verma     |  7.8 |
| Ananya Iyer     |  9.1 |
| Ravnoor Kaur    | 8.55 |
| Niharika Sharma | 8.35 |
| Kabir Singh     | 6.95 |
| Meera Nair      |  8.9 |
| Aarav Mehta     | NULL |
+-----------------+------+
8 rows in set (0.00 sec)

mysql> SELECT DISTINCT program FROM students;
+---------------+
| program       |
+---------------+
| BTech CSE     |
| BTech AI & ML |
| BTech ECE     |
+---------------+
3 rows in set (0.00 sec)
```

> **What happened?** The first query projected only `name` and `cgpa`. The second query collapsed repeated program names into the 3 unique programs offered.

---

## 7. WHERE Clause

### Explanation
The `WHERE` clause filters rows based on a condition. Only rows for which the condition evaluates to **TRUE** are included in the query result.

**Syntax:**
```sql
SELECT col1, col2 FROM table_name WHERE condition;
```

### Terminal & Output Visualization

```text
mysql> SELECT reg_no, name, cgpa
    -> FROM students
    -> WHERE program = 'BTech CSE';
+----------+-----------------+------+
| reg_no   | name            | cgpa |
+----------+-----------------+------+
| 12502868 | Simran Kaur     | 9.42 |
| 12505889 | Ravnoor Kaur    | 8.55 |
| 12506761 | Niharika Sharma | 8.35 |
+----------+-----------------+------+
3 rows in set (0.00 sec)
```

> **What happened?** Out of 8 students, only the 3 students whose `program` equals `'BTech CSE'` passed the filter.

---

## 8. Operators in WHERE

### Explanation
Inside a `WHERE` clause (and `SELECT` expressions), SQL provides three main categories of operators to build conditions and calculations:

1. **Comparison Operators:**
   - `=` (equal), `!=` or `<>` (not equal)
   - `>` (greater than), `<` (less than)
   - `>=` (greater than or equal), `<=` (less than or equal)
2. **Logical Operators:**
   - `AND` — true only if **both** conditions are true
   - `OR` — true if **at least one** condition is true
   - `NOT` — reverses a boolean condition
3. **Arithmetic Operators:**
   - `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (modulo/remainder)

**Syntax:**
```sql
SELECT * FROM table_name WHERE cond1 AND cond2;
SELECT * FROM table_name WHERE cond1 OR NOT cond2;
```

### Terminal & Output Visualization

**Using Comparison + Logical (`AND`) Operators:**
```text
mysql> SELECT name, program, cgpa
    -> FROM students
    -> WHERE program = 'BTech CSE' AND cgpa >= 8.50;
+--------------+-----------+------+
| name         | program   | cgpa |
+--------------+-----------+------+
| Simran Kaur  | BTech CSE | 9.42 |
| Ravnoor Kaur | BTech CSE | 8.55 |
+--------------+-----------+------+
2 rows in set (0.00 sec)
```

**Using Logical (`OR`, `NOT`) Operators:**
```text
mysql> SELECT name, program, cgpa
    -> FROM students
    -> WHERE cgpa > 9.0 OR NOT program = 'BTech CSE';
+-------------+---------------+------+
| name        | program       | cgpa |
+-------------+---------------+------+
| Simran Kaur | BTech CSE     | 9.42 |
| Rohan Verma | BTech AI & ML |  7.8 |
| Ananya Iyer | BTech AI & ML |  9.1 |
| Kabir Singh | BTech ECE     | 6.95 |
| Meera Nair  | BTech ECE     |  8.9 |
| Aarav Mehta | BTech AI & ML | NULL |
+-------------+---------------+------+
6 rows in set (0.00 sec)
```

**Using Arithmetic Operators (e.g., converting 10-point CGPA to Percentage):**
```text
mysql> SELECT name, cgpa, ROUND(cgpa * 10, 1) AS percentage
    -> FROM students
    -> WHERE (cgpa * 10) >= 85;
+--------------+------+------------+
| name         | cgpa | percentage |
+--------------+------+------------+
| Simran Kaur  | 9.42 |       94.2 |
| Ananya Iyer  |  9.1 |       91.0 |
| Ravnoor Kaur | 8.55 |       85.5 |
| Meera Nair   |  8.9 |       89.0 |
+--------------+------+------------+
4 rows in set (0.00 sec)
```

---

## 9. LIMIT Clause

### Explanation
`LIMIT` restricts the **maximum number of rows** returned by a query. It is especially useful when previewing large tables or fetching "Top N" records (when paired with `ORDER BY`).

- `LIMIT n` returns the first `n` rows.
- `LIMIT offset, n` skips `offset` rows and then returns `n` rows (useful for pagination).

**Syntax:**
```sql
SELECT * FROM table_name LIMIT n;
SELECT * FROM table_name LIMIT offset, n;
```

### Terminal & Output Visualization

```text
mysql> SELECT reg_no, name, cgpa FROM students LIMIT 3;
+----------+-------------+------+
| reg_no   | name        | cgpa |
+----------+-------------+------+
| 12502868 | Simran Kaur | 9.42 |
| 12503110 | Rohan Verma |  7.8 |
| 12504205 | Ananya Iyer |  9.1 |
+----------+-------------+------+
3 rows in set (0.00 sec)

mysql> SELECT reg_no, name, cgpa FROM students LIMIT 2, 3;
+----------+-----------------+------+
| reg_no   | name            | cgpa |
+----------+-----------------+------+
| 12504205 | Ananya Iyer     |  9.1 |
| 12505889 | Ravnoor Kaur    | 8.55 |
| 12506761 | Niharika Sharma | 8.35 |
+----------+-----------------+------+
3 rows in set (0.00 sec)
```

> **What happened?** `LIMIT 3` returned rows 1–3. `LIMIT 2, 3` skipped the first 2 rows (`Simran`, `Rohan`) and returned the next 3 rows.

---

## 10. Frequently Used Other Operators & ORDER BY

### Explanation
Beyond basic comparisons, SQL includes convenient shorthand operators for ranges, lists, pattern matching, missing values, and sorting:

| Operator / Clause | Purpose | Example |
| :--- | :--- | :--- |
| `BETWEEN a AND b` | Inclusive range check (`>= a` and `<= b`) | `cgpa BETWEEN 8.0 AND 9.0` |
| `IN (v1, v2, ...)` | Matches any value in a list | `program IN ('BTech CSE', 'BTech ECE')` |
| `NOT IN (...)` | Excludes all values in a list | `program NOT IN ('BTech ECE')` |
| `LIKE` | Pattern matching using `%` (0 or more chars) and `_` (exactly 1 char) | `name LIKE '%Kaur'` |
| `IS NULL` / `IS NOT NULL` | Checks for missing (`NULL`) values (never use `= NULL`!) | `cgpa IS NULL` |
| `ORDER BY col ASC\|DESC` | Sorts rows ascending (`ASC`, default) or descending (`DESC`) | `ORDER BY cgpa DESC` |

### Terminal & Output Visualization

**1. `BETWEEN` and `IN`:**
```text
mysql> SELECT name, program, cgpa
    -> FROM students
    -> WHERE cgpa BETWEEN 8.30 AND 9.10
    ->   AND program IN ('BTech CSE', 'BTech ECE');
+-----------------+-----------+------+
| name            | program   | cgpa |
+-----------------+-----------+------+
| Ravnoor Kaur    | BTech CSE | 8.55 |
| Niharika Sharma | BTech CSE | 8.35 |
| Meera Nair      | BTech ECE |  8.9 |
+-----------------+-----------+------+
3 rows in set (0.00 sec)
```

**2. `LIKE` (Pattern Matching) & `IS NULL`:**
```text
mysql> SELECT name, program FROM students WHERE name LIKE '%Kaur';
+--------------+-----------+
| name         | program   |
+--------------+-----------+
| Simran Kaur  | BTech CSE |
| Ravnoor Kaur | BTech CSE |
+--------------+-----------+
2 rows in set (0.00 sec)

mysql> SELECT reg_no, name, cgpa FROM students WHERE cgpa IS NULL;
+----------+-------------+------+
| reg_no   | name        | cgpa |
+----------+-------------+------+
| 12509012 | Aarav Mehta | NULL |
+----------+-------------+------+
1 row in set (0.00 sec)
```

**3. `ORDER BY` (Sorting Top 3 Students by CGPA):**
```text
mysql> SELECT name, program, cgpa
    -> FROM students
    -> WHERE cgpa IS NOT NULL
    -> ORDER BY cgpa DESC
    -> LIMIT 3;
+--------------+---------------+------+
| name         | program       | cgpa |
+--------------+---------------+------+
| Simran Kaur  | BTech CSE     | 9.42 |
| Ananya Iyer  | BTech AI & ML |  9.1 |
| Meera Nair   | BTech ECE     |  8.9 |
+--------------+---------------+------+
3 rows in set (0.00 sec)
```

---

## 11. Aggregate Functions

### Explanation
Aggregate functions perform a calculation across a set of rows and return a **single summary value**.

The 5 core aggregate functions:
- `COUNT(*)` — counts **all rows** (including rows with `NULL`)
- `COUNT(col)` — counts **non-NULL values** in `col`
- `SUM(col)` — adds all numeric non-NULL values
- `AVG(col)` — calculates the mean of non-NULL values
- `MAX(col)` — finds the largest value
- `MIN(col)` — finds the smallest value

**Syntax:**
```sql
SELECT COUNT(*), AVG(col), MAX(col), MIN(col), SUM(col) FROM table_name;
```

### Terminal & Output Visualization

```text
mysql> SELECT
    ->     COUNT(*) AS total_rows,
    ->     COUNT(cgpa) AS graded_students,
    ->     ROUND(SUM(cgpa), 2) AS sum_cgpa,
    ->     ROUND(AVG(cgpa), 2) AS avg_cgpa,
    ->     MAX(cgpa) AS highest_cgpa,
    ->     MIN(cgpa) AS lowest_cgpa
    -> FROM students;
+------------+-----------------+----------+----------+--------------+-------------+
| total_rows | graded_students | sum_cgpa | avg_cgpa | highest_cgpa | lowest_cgpa |
+------------+-----------------+----------+----------+--------------+-------------+
|          8 |               7 |    59.07 |     8.44 |         9.42 |        6.95 |
+------------+-----------------+----------+----------+--------------+-------------+
1 row in set (0.00 sec)
```

> **Notice the difference:** `total_rows` is `8`, while `graded_students` (`COUNT(cgpa)`) is `7` because `Aarav Mehta` has `cgpa = NULL`. Aggregate functions like `AVG`, `SUM`, `MAX`, and `MIN` automatically ignore `NULL` values (`59.07 / 7 = 8.44`).

---

## 12. GROUP BY Clause

### Explanation
`GROUP BY` splits rows into **groups** that share the same value in one or more columns, and then applies aggregate functions (`COUNT`, `AVG`, `MAX`, etc.) to **each group separately**.

**Important Rule:** Every column in `SELECT` that is not inside an aggregate function must appear in the `GROUP BY` clause.

**Syntax:**
```sql
SELECT group_col, AGG_FUNC(col)
FROM table_name
GROUP BY group_col;
```

### Terminal & Output Visualization

```text
mysql> SELECT
    ->     program,
    ->     COUNT(*) AS student_count,
    ->     ROUND(AVG(cgpa), 2) AS avg_cgpa,
    ->     MAX(cgpa) AS top_cgpa
    -> FROM students
    -> GROUP BY program;
+---------------+---------------+----------+----------+
| program       | student_count | avg_cgpa | top_cgpa |
+---------------+---------------+----------+----------+
| BTech CSE     |             3 |     8.77 |     9.42 |
| BTech AI & ML |             3 |     8.45 |      9.1 |
| BTech ECE     |             2 |     7.93 |      8.9 |
+---------------+---------------+----------+----------+
3 rows in set (0.00 sec)
```

> **How it works visually:**
> ```text
> [8 student rows] ──GROUP BY program──> Bucket 1: BTech CSE (3 rows)     ──> avg 8.77
>                                    ──> Bucket 2: BTech AI & ML (3 rows) ──> avg 8.45
>                                    ──> Bucket 3: BTech ECE (2 rows)     ──> avg 7.93
> ```

---

## 13. HAVING Clause

### Explanation
`HAVING` filters **groups** created by `GROUP BY`, based on aggregate conditions (such as `COUNT(*) > 2` or `AVG(cgpa) >= 8.4`).

**`WHERE` vs `HAVING`:**
- `WHERE` filters **individual rows** *before* grouping (cannot use `AVG()`, `COUNT()`, etc.).
- `HAVING` filters **grouped summaries** *after* `GROUP BY` (used with aggregate functions).

**Syntax:**
```sql
SELECT group_col, AGG_FUNC(col)
FROM table_name
GROUP BY group_col
HAVING aggregate_condition;
```

### Terminal & Output Visualization

```text
mysql> SELECT
    ->     program,
    ->     COUNT(*) AS student_count,
    ->     ROUND(AVG(cgpa), 2) AS avg_cgpa
    -> FROM students
    -> GROUP BY program
    -> HAVING AVG(cgpa) >= 8.40;
+---------------+---------------+----------+
| program       | student_count | avg_cgpa |
+---------------+---------------+----------+
| BTech CSE     |             3 |     8.77 |
| BTech AI & ML |             3 |     8.45 |
+---------------+---------------+----------+
2 rows in set (0.00 sec)
```

> **What happened?** `BTech ECE` (`avg_cgpa = 7.93`) was filtered out by `HAVING`, leaving only programs whose group average is at least `8.40`.

---

## 14. General Order of SQL Clauses

### Explanation
SQL has a strict **writing order** (how you type the query) and an internal **execution order** (how the database engine processes it). Understanding execution order explains *why* you cannot use a `SELECT` alias inside `WHERE`, or why `WHERE` runs before `GROUP BY`.

| Writing Order (Syntax) | Execution Order (Engine) | Purpose |
| :--- | :--- | :--- |
| 1. `SELECT` | 5. `SELECT` | Pick columns & compute expressions/aliases |
| 2. `FROM` | 1. `FROM` | Locate source table(s) |
| 3. `WHERE` | 2. `WHERE` | Filter individual rows |
| 4. `GROUP BY` | 3. `GROUP BY` | Group remaining rows |
| 5. `HAVING` | 4. `HAVING` | Filter groups |
| 6. `ORDER BY` | 6. `ORDER BY` | Sort the final result set |
| 7. `LIMIT` | 7. `LIMIT` | Trim output to N rows |

### Terminal & Output Visualization

```text
mysql> SELECT program, COUNT(*) AS graded_count, ROUND(AVG(cgpa), 2) AS avg_cgpa
    -> FROM students
    -> WHERE cgpa IS NOT NULL
    -> GROUP BY program
    -> HAVING AVG(cgpa) >= 8.00
    -> ORDER BY avg_cgpa DESC
    -> LIMIT 1;
+-----------+--------------+----------+
| program   | graded_count | avg_cgpa |
+-----------+--------------+----------+
| BTech CSE |            3 |     8.77 |
+-----------+--------------+----------+
1 row in set (0.00 sec)
```

> **Step-by-Step Execution Visualization:**
> 1. **`FROM students`**: Loads all 8 rows.
> 2. **`WHERE cgpa IS NOT NULL`**: Drops `Aarav Mehta` (`NULL`) → 7 rows remain.
> 3. **`GROUP BY program`**: Forms 3 groups (`BTech CSE`: 3, `BTech AI & ML`: 2, `BTech ECE`: 2).
> 4. **`HAVING AVG(cgpa) >= 8.00`**: Drops `BTech ECE` (`7.93`) → 2 groups remain.
> 5. **`SELECT ...`**: Computes `graded_count` and `avg_cgpa` aliases.
> 6. **`ORDER BY avg_cgpa DESC`**: Sorts `BTech CSE` (`8.77`) before `BTech AI & ML` (`8.45`).
> 7. **`LIMIT 1`**: Returns only the top 1 row (`BTech CSE`).

---

## 15. UPDATE Table

### Explanation
`UPDATE` is a **DML** command used to modify existing data inside one or more rows of a table.

- Always include a `WHERE` clause to target specific rows. **Omitting `WHERE` updates every single row in the table!**
- *(MySQL Tip)*: If MySQL Workbench blocks an update with Error `1175` (Safe Update Mode), you can run `SET SQL_SAFE_UPDATES = 0;` or filter using the `PRIMARY KEY`.

**Syntax:**
```sql
UPDATE table_name
SET col1 = new_val1, col2 = new_val2
WHERE condition;
```

### Terminal & Output Visualization

```text
mysql> UPDATE students
    -> SET cgpa = 8.20
    -> WHERE reg_no = 12509012;
Query OK, 1 row affected (0.01 sec)
Rows matched: 1  Changed: 1  Warnings: 0

mysql> UPDATE students
    -> SET cgpa = ROUND(cgpa + 0.15, 2)
    -> WHERE program = 'BTech ECE';
Query OK, 2 rows affected (0.00 sec)
Rows matched: 2  Changed: 2  Warnings: 0

mysql> SELECT reg_no, name, program, cgpa FROM students;
+----------+-----------------+---------------+------+
| reg_no   | name            | program       | cgpa |
+----------+-----------------+---------------+------+
| 12502868 | Simran Kaur     | BTech CSE     | 9.42 |
| 12503110 | Rohan Verma     | BTech AI & ML |  7.8 |
| 12504205 | Ananya Iyer     | BTech AI & ML |  9.1 |
| 12505889 | Ravnoor Kaur    | BTech CSE     | 8.55 |
| 12506761 | Niharika Sharma | BTech CSE     | 8.35 |
| 12507340 | Kabir Singh     | BTech ECE     |  7.1 |
| 12508115 | Meera Nair      | BTech ECE     | 9.05 |
| 12509012 | Aarav Mehta     | BTech AI & ML |  8.2 |
+----------+-----------------+---------------+------+
8 rows in set (0.00 sec)
```

> **What happened?** `Aarav Mehta`'s CGPA changed from `NULL` to `8.2`, and both `BTech ECE` students (`Kabir` `6.95 → 7.1` and `Meera` `8.9 → 9.05`) received a `+0.15` adjustment.

---

## 16. DELETE from Table

### Explanation
`DELETE FROM` is a **DML** command that removes **existing rows** from a table.

- With `WHERE`: deletes only the matching row(s).
- Without `WHERE` (`DELETE FROM table_name;`): deletes **all rows** in the table, leaving an empty table structure.
- Because `DELETE` logs row-by-row deletions, it can be rolled back inside a transaction.

**Syntax:**
```sql
DELETE FROM table_name WHERE condition;
```

### Terminal & Output Visualization

```text
mysql> DELETE FROM students
    -> WHERE reg_no = 12507340;
Query OK, 1 row affected (0.01 sec)

mysql> SELECT reg_no, name, program, cgpa FROM students;
+----------+-----------------+---------------+------+
| reg_no   | name            | program       | cgpa |
+----------+-----------------+---------------+------+
| 12502868 | Simran Kaur     | BTech CSE     | 9.42 |
| 12503110 | Rohan Verma     | BTech AI & ML |  7.8 |
| 12504205 | Ananya Iyer     | BTech AI & ML |  9.1 |
| 12505889 | Ravnoor Kaur    | BTech CSE     | 8.55 |
| 12506761 | Niharika Sharma | BTech CSE     | 8.35 |
| 12508115 | Meera Nair      | BTech ECE     | 9.05 |
| 12509012 | Aarav Mehta     | BTech AI & ML |  8.2 |
+----------+-----------------+---------------+------+
7 rows in set (0.00 sec)
```

> **What happened?** `Kabir Singh` (`12507340`) was permanently removed from `students`, reducing the row count from 8 to 7.

---

## 17. ALTER Table

### Explanation
`ALTER TABLE` is a **DDL** command used to modify the **structure (schema)** of an existing table without deleting the table itself.

Common `ALTER TABLE` operations:
- `ADD COLUMN` — adds a new column
- `DROP COLUMN` — removes an existing column and its data
- `MODIFY COLUMN` — changes a column's data type or constraint
- `CHANGE COLUMN` — renames a column **and** sets its data type
- `RENAME TO` — renames the table itself

**Syntax:**
```sql
ALTER TABLE table_name ADD COLUMN col_name datatype constraint;
ALTER TABLE table_name DROP COLUMN col_name;
ALTER TABLE table_name MODIFY COLUMN col_name new_datatype;
ALTER TABLE table_name CHANGE COLUMN old_name new_name datatype;
ALTER TABLE table_name RENAME TO new_table_name;
```

### Terminal & Output Visualization

```text
-- 1. Add a new column with a default value
mysql> ALTER TABLE students ADD COLUMN city VARCHAR(50) DEFAULT 'Chandigarh';
Query OK, 0 rows affected (0.03 sec)
Records: 0  Duplicates: 0  Warnings: 0

-- 2. Rename 'program' column to 'branch' and widen VARCHAR to 60
mysql> ALTER TABLE students CHANGE COLUMN program branch VARCHAR(60);
Query OK, 0 rows affected (0.02 sec)

-- 3. Modify 'cgpa' from FLOAT to DECIMAL(4, 2)
mysql> ALTER TABLE students MODIFY COLUMN cgpa DECIMAL(4, 2);
Query OK, 7 rows affected (0.04 sec)

mysql> SELECT * FROM students LIMIT 3;
+----------+-------------+---------------+------+------------+
| reg_no   | name        | branch        | cgpa | city       |
+----------+-------------+---------------+------+------------+
| 12502868 | Simran Kaur | BTech CSE     | 9.42 | Chandigarh |
| 12503110 | Rohan Verma | BTech AI & ML | 7.80 | Chandigarh |
| 12504205 | Ananya Iyer | BTech AI & ML | 9.10 | Chandigarh |
+----------+-------------+---------------+------+------------+
3 rows in set (0.00 sec)

-- 4. Drop the 'city' column and rename the table
mysql> ALTER TABLE students DROP COLUMN city;
Query OK, 0 rows affected (0.02 sec)

mysql> ALTER TABLE students RENAME TO university_students;
Query OK, 0 rows affected (0.02 sec)

mysql> DESC university_students;
+--------+--------------+------+-----+---------+-------+
| Field  | Type         | Null | Key | Default | Extra |
+--------+--------------+------+-----+---------+-------+
| reg_no | int          | NO   | PRI | NULL    |       |
| name   | varchar(100) | NO   |     | NULL    |       |
| branch | varchar(60)  | YES  |     | NULL    |       |
| cgpa   | decimal(4,2) | YES  |     | NULL    |       |
+--------+--------------+------+-----+---------+-------+
4 rows in set (0.00 sec)
```

> **What happened?** The table temporarily gained `city` (`Chandigarh` for all rows), renamed `program` to `branch`, converted `cgpa` to exact `DECIMAL(4, 2)`, dropped `city`, and renamed the table to `university_students`.

---

## 18. TRUNCATE Table

### Explanation
`TRUNCATE TABLE` is a **DDL** command that quickly deletes **all rows** from a table while **keeping the table structure (columns, types, constraints)** intact.

- Unlike `DELETE`, `TRUNCATE` cannot take a `WHERE` clause—it always wipes every row.
- It is much faster than `DELETE` on large tables because it deallocates data pages instead of deleting row by row (and resets `AUTO_INCREMENT` counters).
- *(Foreign Key Note)*: If a child table (like `enrollments`) has a `FOREIGN KEY` pointing to the table you want to truncate, you must truncate or drop the child table first.

**Syntax:**
```sql
TRUNCATE TABLE table_name;
```

### Terminal & Output Visualization

```text
-- Remove child table reference first (from Section 5)
mysql> DROP TABLE enrollments;
Query OK, 0 rows affected (0.02 sec)

-- Truncate the main table
mysql> TRUNCATE TABLE university_students;
Query OK, 0 rows affected (0.03 sec)

mysql> SELECT * FROM university_students;
Empty set (0.00 sec)

mysql> DESC university_students;
+--------+--------------+------+-----+---------+-------+
| Field  | Type         | Null | Key | Default | Extra |
+--------+--------------+------+-----+---------+-------+
| reg_no | int          | NO   | PRI | NULL    |       |
| name   | varchar(100) | NO   |     | NULL    |       |
| branch | varchar(60)  | YES  |     | NULL    |       |
| cgpa   | decimal(4,2) | YES  |     | NULL    |       |
+--------+--------------+------+-----+---------+-------+
4 rows in set (0.00 sec)
```

> **What happened?** `SELECT *` returns `Empty set` (all data rows are gone), while `DESC` proves the table and its 4 columns still exist and are ready for new `INSERT`s.

### Quick Comparison: `DELETE` vs `TRUNCATE` vs `DROP`

| Feature | `DELETE` | `TRUNCATE` | `DROP` |
| :--- | :--- | :--- | :--- |
| **Command Type** | DML | DDL | DDL |
| **Deletes** | Specific rows (`WHERE`) or all rows | All rows only | Entire table (rows + schema) |
| **Table Structure Kept?** | Yes | Yes | No (table is destroyed) |
| **Speed** | Slower (row-by-row) | Fast (page-level) | Instant |
| **Can use `WHERE`?** | Yes | No | No |

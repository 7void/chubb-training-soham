CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY IDENTITY(1,1),
    EmployeeName VARCHAR(100) NOT NULL,
    Department VARCHAR(50),
    Salary DECIMAL(10,2),
    City VARCHAR(50),
    JoiningDate DATE
);

INSERT INTO Employees
(EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('Rahul Sharma', 'IT', 65000, 'Hyderabad', '2024-01-15');

INSERT INTO Employees
(EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('Priya Reddy', 'HR', 45000, 'Bangalore', '2023-06-10'),
('Arjun Kumar', 'IT', 85000, 'Hyderabad', '2022-03-12'),
('Sneha Patel', 'Finance', 55000, 'Mumbai', '2024-02-20'),
('Vikram Singh', 'Sales', 40000, 'Delhi', '2025-01-10'),
('Neha Gupta', 'IT', 75000, 'Bangalore', '2023-07-15'),
('Amit Verma', 'Finance', 60000, 'Mumbai', '2022-11-25'),
('Sara Ahmed', 'HR', 48000, 'Hyderabad', '2024-08-12'),
('Rohit Das', 'Sales', 52000, 'Delhi', '2023-09-18');

SELECT employeename, department FROM employees;
SELECT * FROM employees;

SELECT * FROM Employees
WHERE Salary > 60000;

SELECT * FROM Employees
WHERE Department = 'IT'
AND City = 'Hyderabad';

UPDATE Employees
SET Salary = 70000
WHERE EmployeeID = 1;

UPDATE Employees
SET Salary = Salary * 1.10
WHERE Department = 'IT';

SELECT *
FROM Employees
WHERE Department = 'Finance';

SELECT *
FROM Employees
WHERE Salary > 50000;

SELECT *
FROM Employees
WHERE Department = 'IT'
AND City = 'Bangalore';
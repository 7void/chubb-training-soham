CREATE DATABASE CompanyDB;
USE CompanyDB;

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY IDENTITY(1,1),
    DepartmentName VARCHAR(100) NOT NULL UNIQUE,
    Manager VARCHAR(100)
);

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY IDENTITY(1,1),
    EmployeeName VARCHAR(100) NOT NULL,
    Salary DECIMAL(10,2),
    DepartmentID INT NOT NULL,
    FOREIGN KEY (DepartmentID)
        REFERENCES Departments(DepartmentID)
);

CREATE TABLE Skills (
    SkillID INT PRIMARY KEY IDENTITY(1,1),
    SkillName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE EmployeeSkills (
    EmployeeID INT,
    SkillID INT,

    PRIMARY KEY (EmployeeID, SkillID),

    FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID),

    FOREIGN KEY (SkillID)
        REFERENCES Skills(SkillID)
);


INSERT INTO Departments (DepartmentName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);

SELECT * FROM Departments;
SELECT * FROM Employees;
SELECT * FROM Skills;
SELECT * FROM EmployeeSkills;


CREATE DATABASE ShoppingDB;
GO

USE ShoppingDB;
GO

CREATE TABLE dbo.Customers (
    CustomerID INT PRIMARY KEY,
    CustomerName NVARCHAR(100) NOT NULL,
    Email VARCHAR(255) UNIQUE,
    City NVARCHAR(100)
);

CREATE TABLE dbo.Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT NOT NULL,
    OrderDate DATE NOT NULL,
    Amount DECIMAL(12, 2) NOT NULL,
    CONSTRAINT FK_Orders_Customers
        FOREIGN KEY (CustomerID) REFERENCES dbo.Customers(CustomerID)
);
GO

INSERT INTO dbo.Customers (CustomerID, CustomerName, Email, City)
VALUES
    (1, N'Kiran',  'kiran@example.com',  N'Hyderabad'),
    (2, N'Meera',  'meera@example.com',  N'Mumbai'),
    (3, N'David',  'david@example.com',  N'Bangalore'),
    (4, N'Farhan', 'farhan@example.com', N'Delhi'),
    (5, N'Kavya',  'kavya@example.com',  N'Chennai');

INSERT INTO dbo.Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES
    (101, 1, '2026-12-01', 15000),
    (102, 2, '2026-12-02',  8500),
    (103, 1, '2026-12-03', 22000),
    (104, 3, '2026-12-04',  4500),
    (105, 4, '2026-12-05', 12000),
    (106, 2, '2026-12-06',  7500);

SELECT * FROM dbo.Customers ORDER BY CustomerID;
SELECT * FROM dbo.Orders ORDER BY OrderID;

UPDATE dbo.Customers
SET City = N'Hyderabad'
WHERE CustomerID = 2;

SELECT * FROM dbo.Customers WHERE CustomerID = 2;

USE EmployeeDB
;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
INNER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
LEFT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
RIGHT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
FULL OUTER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

WITH HighSalaryEmployees AS (
    SELECT EmployeeID, EmployeeName, Salary
    FROM Employees
    WHERE Salary > 60000
)
SELECT * FROM HighSalaryEmployees;


CREATE PROCEDURE GetAllEmployees
AS
BEGIN
    SELECT * FROM Employees;
END;
GO

EXEC GetAllEmployees;

CREATE PROCEDURE GetEmployeesByDepartment
    @DepartmentID INT
AS
BEGIN
    SELECT *
    FROM Employees
    WHERE DepartmentID = @DepartmentID;
END;
GO

EXEC GetEmployeesByDepartment 101;
EXEC GetEmployeesByDepartment 102;
EXEC GetEmployeesByDepartment 103;

CREATE PROCEDURE GetHighSalaryEmployees
    @MinSalary DECIMAL(10,2) = 50000
AS
BEGIN
    SELECT *
    FROM Employees
    WHERE Salary > @MinSalary;
END;
GO

EXEC GetHighSalaryEmployees;
EXEC GetHighSalaryEmployees 70000;


CREATE PROCEDURE AddEmployee
    @EmployeeName VARCHAR(100),
    @Salary DECIMAL(10,2),
    @DepartmentID INT
AS
BEGIN
    INSERT INTO Employees
        (EmployeeName, Salary, DepartmentID)
    VALUES
        (@EmployeeName, @Salary, @DepartmentID);
END;
GO

EXEC AddEmployee 'Joseph', 55000, 1;
EXEC AddEmployee 'Ananya', 65000, 2;

CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Employees
        WHERE EmployeeID = @EmployeeID
    )
    BEGIN
        SELECT *
        FROM Employees
        WHERE EmployeeID = @EmployeeID;
    END
    ELSE
    BEGIN
        PRINT 'Employee not found';
    END
END;
GO

EXEC FindEmployee 1;
EXEC FindEmployee 999;


CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY,
    AccountHolder VARCHAR(100),
    Balance DECIMAL(12,2)
);

BEGIN TRANSACTION;

UPDATE Accounts
SET Balance = Balance - 10000
WHERE AccountID = 101;

UPDATE Accounts
SET Balance = Balance + 10000
WHERE AccountID = 102;

COMMIT TRANSACTION;

SELECT * FROM Accounts;
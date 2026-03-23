DO $$ DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = current_schema()) LOOP
        EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
    END LOOP;
END $$;

CREATE TABLE Students (
    Student_ID SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(150) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    College VARCHAR(150),
    Branch VARCHAR(100),
    Graduation_Year INT,
    Resume VARCHAR(255),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Companies (
    Company_ID SERIAL PRIMARY KEY,
    Company_Name VARCHAR(150) NOT NULL,
    Email VARCHAR(150) UNIQUE NOT NULL,
    Industry VARCHAR(100),
    Location VARCHAR(150),
    Password VARCHAR(255) NOT NULL
);

CREATE TABLE Skills (
    Skill_ID SERIAL PRIMARY KEY,
    Skill_Name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE Student_Skills (
    Student_ID INT REFERENCES Students(Student_ID) ON DELETE CASCADE,
    Skill_ID INT REFERENCES Skills(Skill_ID) ON DELETE CASCADE,
    Proficiency_Level VARCHAR(50),
    PRIMARY KEY (Student_ID, Skill_ID)
);

CREATE TABLE Internships (
    Internship_ID SERIAL PRIMARY KEY,
    Company_ID INT REFERENCES Companies(Company_ID) ON DELETE CASCADE,
    Title VARCHAR(200) NOT NULL,
    Description TEXT,
    Stipend NUMERIC(10, 2),
    Duration VARCHAR(50),
    Location VARCHAR(100),
    Deadline DATE,
    Posted_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Status VARCHAR(50) DEFAULT 'Verified', -- Default Verified due to mock data needs
    Admin_ID INT REFERENCES Admin(Admin_ID) ON DELETE SET NULL
);

CREATE TABLE Internship_Skills (
    Internship_ID INT REFERENCES Internships(Internship_ID) ON DELETE CASCADE,
    Skill_ID INT REFERENCES Skills(Skill_ID) ON DELETE CASCADE,
    PRIMARY KEY (Internship_ID, Skill_ID)
);

CREATE TABLE Applications (
    Application_ID SERIAL PRIMARY KEY,
    Student_ID INT REFERENCES Students(Student_ID) ON DELETE CASCADE,
    Internship_ID INT REFERENCES Internships(Internship_ID) ON DELETE CASCADE,
    Applied_Date DATE DEFAULT CURRENT_DATE,
    Status VARCHAR(50) DEFAULT 'Pending',
    UNIQUE (Student_ID, Internship_ID)
);

CREATE TABLE Admin (
    Admin_ID SERIAL PRIMARY KEY,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Email VARCHAR(150) UNIQUE NOT NULL
);

-- Mock Data
INSERT INTO Skills (Skill_Name) VALUES 
('React.js'), ('Node.js'), ('MySQL'), ('Python'), ('Tailwind CSS'), ('OpenCV');

INSERT INTO Students (Name, Email, Password, College, Branch, Graduation_Year) VALUES 
('Sunny Prasad', 'sunny.p@example.com', 'hash_pass_1', 'Dyal Singh College', 'Computer Science', 2027),
('Yash Raj Kushwaha', 'yash.r@example.com', 'hash_pass_2', 'Dyal Singh College', 'Computer Science', 2027),
('Sumit Kumar', 'sumit.k@example.com', 'hash_pass_3', 'Dyal Singh College', 'Computer Science', 2027);

INSERT INTO Student_Skills (Student_ID, Skill_ID, Proficiency_Level) VALUES 
(1, 1, 'Expert'),
(1, 5, 'Advanced'),
(2, 2, 'Advanced'),
(3, 3, 'Intermediate');

INSERT INTO Companies (Company_Name, Email, Industry, Location, Password) VALUES 
('TechCorp Solutions', 'hr@techcorp.com', 'Software Development', 'Remote', 'corp_pass_99'),
('Urban AI Labs', 'hiring@urbanai.io', 'Artificial Intelligence', 'New Delhi', 'urban_pass_88');

INSERT INTO Internships (Company_ID, Title, Description, Stipend, Duration, Location, Deadline) VALUES 
(1, 'Frontend Developer Intern', 'Work on React.js and Tailwind projects.', 15000.00, '3 Months', 'Remote', '2026-05-15'),
(2, 'Backend & Database Intern', 'Manage MySQL databases and Node.js APIs.', 18000.00, '6 Months', 'New Delhi', '2026-06-01');

INSERT INTO Internship_Skills (Internship_ID, Skill_ID) VALUES 
(1, 1), (1, 5),
(2, 2), (2, 3);

INSERT INTO Applications (Student_ID, Internship_ID, Status) VALUES 
(1, 1, 'Pending'),
(2, 2, 'Reviewed');

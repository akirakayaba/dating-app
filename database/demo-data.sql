-- ============================================================
--  TEST DATA — 10 IT Professional Users
--  Run this AFTER all schema and procedure files
--  Passwords are all: Test1234!
--  bcrypt hash of "Test1234!" with salt rounds 10
-- ============================================================

-- ============================================================
--  MEMBERS (login accounts)
-- ============================================================
INSERT INTO Member (Email, Password, DateOfBirth) VALUES
('alex.smith@test.com',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1995-03-12'),
('sara.jones@test.com',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1997-07-24'),
('mike.chen@test.com',     '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1993-11-05'),
('priya.patel@test.com',   '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1996-01-18'),
('james.wilson@test.com',  '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1994-09-30'),
('emma.davis@test.com',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1998-04-15'),
('ryan.kumar@test.com',    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1992-06-22'),
('lisa.nguyen@test.com',   '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1999-12-08'),
('david.lee@test.com',     '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1991-08-17'),
('nina.garcia@test.com',   '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1996-02-28');

-- ============================================================
--  MEMBER PROFILES
--  Roles reference ITRole seeded in schema_updated.sql:
--  1=Frontend Dev, 2=Backend Dev, 3=Full Stack, 4=Mobile Dev
--  5=DevOps, 6=Cloud Architect, 7=DBA, 8=Data Scientist
--  9=Data Engineer, 10=ML Engineer, 11=Cybersecurity
--  12=Pen Tester, 13=QA Engineer, 14=UI/UX, 15=Product Manager
-- ============================================================
INSERT INTO MemberProfile
    (MemberID, FirstName, LastName, NickName, Salutation, Gender,
     Description, City, Province, Country,
     RoleID, YearsExp, Latitude, Longitude, MemberType)
VALUES
-- Alex: Frontend Dev, Toronto
(1, 'Alex',  'Smith',   'alexs',   'Mr',  'Male',
 'Passionate frontend dev who loves clean UI and smooth animations. Looking for someone who speaks fluent API.',
 'Toronto', 'Ontario', 'Canada', 1, 4, 43.651070, -79.347015, 'Free'),

-- Sara: Data Scientist, Toronto
(2, 'Sara',  'Jones',   'saraj',   'Ms',  'Female',
 'Data scientist who turns messy datasets into love stories. Pandas > people (usually).',
 'Toronto', 'Ontario', 'Canada', 8, 5, 43.653226, -79.383184, 'Paid'),

-- Mike: Backend Dev, Mississauga (near Toronto)
(3, 'Mike',  'Chen',    'mikec',   'Mr',  'Male',
 'Backend engineer obsessed with clean architecture. REST APIs are my love language.',
 'Mississauga', 'Ontario', 'Canada', 2, 7, 43.589045, -79.644120, 'Free'),

-- Priya: ML Engineer, Toronto
(4, 'Priya', 'Patel',   'priyap',  'Ms',  'Female',
 'ML engineer training models by day, looking for my own best-match algorithm by night.',
 'Toronto', 'Ontario', 'Canada', 10, 3, 43.670000, -79.387000, 'Paid'),

-- James: DevOps, Brampton (near Toronto)
(5, 'James', 'Wilson',  'jamesw',  'Mr',  'Male',
 'DevOps engineer keeping systems alive 24/7. Looking for someone who appreciates uptime and good coffee.',
 'Brampton', 'Ontario', 'Canada', 5, 6, 43.683334, -79.766670, 'Free'),

-- Emma: UI/UX Designer, Toronto
(6, 'Emma',  'Davis',   'emmad',   'Ms',  'Female',
 'UX designer who believes great design solves real problems. Figma is my second home.',
 'Toronto', 'Ontario', 'Canada', 14, 4, 43.644230, -79.402130, 'Paid'),

-- Ryan: Full Stack, Hamilton (1hr from Toronto)
(7, 'Ryan',  'Kumar',   'ryank',   'Mr',  'Male',
 'Full stack dev who can argue about tabs vs spaces for hours. Looking for my pair programmer.',
 'Hamilton', 'Ontario', 'Canada', 3, 8, 43.255203, -79.843826, 'Free'),

-- Lisa: Mobile Dev, Toronto
(8, 'Lisa',  'Nguyen',  'lisan',   'Ms',  'Female',
 'Mobile developer who has shipped 5 apps to the App Store. SwiftUI enthusiast.',
 'Toronto', 'Ontario', 'Canada', 4, 3, 43.656490, -79.380980, 'Paid'),

-- David: Cloud Architect, Oakville (near Toronto)
(9, 'David', 'Lee',     'davidl',  'Mr',  'Male',
 'Cloud architect living in AWS. If you know what IAM roles are, we will get along great.',
 'Oakville', 'Ontario', 'Canada', 6, 10, 43.467517, -79.687666, 'Free'),

-- Nina: Cybersecurity, Toronto
(10,'Nina',  'Garcia',  'ninag',   'Ms',  'Female',
 'Cybersecurity analyst who finds vulnerabilities for fun. Looking for someone I cannot hack.',
 'Toronto', 'Ontario', 'Canada', 11, 5, 43.648550, -79.385590, 'Paid');


-- ============================================================
--  MEMBER SKILLS
--  Skill IDs from seed in schema_updated.sql:
--  1=Python, 2=JavaScript, 3=TypeScript, 4=Java, 5=C#
--  6=Go, 7=Rust, 8=React, 9=Vue.js, 10=Angular
--  11=Node.js, 12=Django, 13=Spring Boot, 14=AWS
--  15=Azure, 16=Google Cloud, 17=Docker, 18=Kubernetes
--  19=PostgreSQL, 20=MySQL, 21=MongoDB, 22=Redis
--  23=TensorFlow, 24=PyTorch
-- ============================================================
INSERT INTO MemberSkill (MemberID, SkillID, ProficiencyLevel) VALUES
-- Alex (Frontend): JS, TS, React, Vue
(1, 2,  'Expert'),
(1, 3,  'Advanced'),
(1, 8,  'Expert'),
(1, 9,  'Intermediate'),

-- Sara (Data Scientist): Python, TensorFlow, PyTorch, PostgreSQL
(2, 1,  'Expert'),
(2, 23, 'Advanced'),
(2, 24, 'Advanced'),
(2, 19, 'Intermediate'),

-- Mike (Backend): Java, Python, Spring Boot, PostgreSQL, Docker
(3, 4,  'Expert'),
(3, 1,  'Advanced'),
(3, 13, 'Expert'),
(3, 19, 'Advanced'),
(3, 17, 'Intermediate'),

-- Priya (ML Engineer): Python, TensorFlow, PyTorch, Google Cloud
(4, 1,  'Expert'),
(4, 23, 'Expert'),
(4, 24, 'Advanced'),
(4, 16, 'Intermediate'),

-- James (DevOps): Docker, Kubernetes, AWS, Python, Go
(5, 17, 'Expert'),
(5, 18, 'Expert'),
(5, 14, 'Advanced'),
(5, 1,  'Intermediate'),
(5, 6,  'Intermediate'),

-- Emma (UI/UX): JS, TypeScript, React, Vue
(6, 2,  'Advanced'),
(6, 3,  'Intermediate'),
(6, 8,  'Advanced'),
(6, 9,  'Advanced'),

-- Ryan (Full Stack): JS, TS, React, Node.js, Python, PostgreSQL, Docker
(7, 2,  'Expert'),
(7, 3,  'Advanced'),
(7, 8,  'Advanced'),
(7, 11, 'Expert'),
(7, 1,  'Intermediate'),
(7, 19, 'Advanced'),
(7, 17, 'Intermediate'),

-- Lisa (Mobile): JS, TS, React, Node.js, MongoDB
(8, 2,  'Advanced'),
(8, 3,  'Advanced'),
(8, 8,  'Intermediate'),
(8, 11, 'Advanced'),
(8, 21, 'Intermediate'),

-- David (Cloud): AWS, Azure, Google Cloud, Docker, Kubernetes, Python
(9, 14, 'Expert'),
(9, 15, 'Advanced'),
(9, 16, 'Advanced'),
(9, 17, 'Expert'),
(9, 18, 'Expert'),
(9, 1,  'Intermediate'),

-- Nina (Cybersecurity): Python, Go, AWS, Docker
(10, 1,  'Advanced'),
(10, 6,  'Advanced'),
(10, 14, 'Intermediate'),
(10, 17, 'Intermediate');


-- ============================================================
--  MEMBER PREFERENCES
--  What each user is looking for
-- ============================================================
INSERT INTO MemberPreferences
    (MemberID, PreferredRoleID, PreferredCategory, MinYearsExp, MaxYearsExp, GenderPref, MaxDistanceKm)
VALUES
-- Alex (Frontend) → looking for Backend Dev, any exp, Female, within 80km
(1,  2,    NULL,            0,  15, 'Female', 80),

-- Sara (Data Sci) → looking for any Data role, 3-10 yrs, Male, within 60km
(2,  NULL, 'Data',          3,  10, 'Male',   60),

-- Mike (Backend) → looking for Frontend Dev, any exp, Female, within 100km
(3,  1,    NULL,            0,  15, 'Female', 100),

-- Priya (ML Eng) → looking for any Data or Dev, 2-8 yrs, Male, within 70km
(4,  NULL, 'Development',   2,  8,  'Male',   70),

-- James (DevOps) → looking for Cloud/Infra role, Female, within 100km
(5,  NULL, 'Infrastructure',0,  15, 'Female', 100),

-- Emma (UI/UX) → looking for Full Stack Dev, 4-12 yrs, Male, within 80km
(6,  3,    NULL,            4,  12, 'Male',   80),

-- Ryan (Full Stack) → looking for UI/UX, 2-8 yrs, Female, within 100km
(7,  14,   NULL,            2,  8,  'Female', 100),

-- Lisa (Mobile) → looking for Backend Dev, 5-12 yrs, Male, within 60km
(8,  2,    NULL,            5,  12, 'Male',   60),

-- David (Cloud) → looking for DevOps/Infra, Female, within 80km
(9,  NULL, 'Infrastructure',0,  15, 'Female', 80),

-- Nina (Security) → looking for any Development role, Male, within 70km
(10, NULL, 'Development',   0,  15, 'Male',   70);


-- ============================================================
--  SOME INITIAL INTERACTIONS (to test like-back boost + mutual matches)
-- ============================================================
INSERT INTO MemberInteraction (MemberID, TargetID, Action) VALUES
-- Alex likes Sara's profile (frontend → data sci)
(1, 2,  'like'),
-- Sara likes Alex back → mutual match!
(2, 1,  'like'),

-- Mike likes Priya
(3, 4,  'superlike'),
-- Priya likes Mike back → mutual match!
(4, 3,  'like'),

-- Emma likes Ryan
(6, 7,  'like'),
-- Ryan likes Emma back → mutual match!
(7, 6,  'superlike'),

-- Lisa likes David
(8, 9,  'like'),

-- James passes on Nina
(5, 10, 'pass'),

-- Nina likes Ryan
(10, 7, 'like');


-- ============================================================
--  NOW RUN THE PIPELINE TO GENERATE FEEDS
--  Run this last after all inserts above
-- ============================================================
CALL run_matching_pipeline(100, 10);
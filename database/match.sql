-- ============================================================
--  IT DATING APP — UPDATED SCHEMA
--  Replaces age-based preferences with IT role/skill preferences
--  Everything else (matching pipeline, feeds) stays the same
-- ============================================================


-- ============================================================
--  IT ROLES LOOKUP TABLE
--  e.g. Frontend Developer, Backend Developer, DevOps, Data Scientist...
-- ============================================================
CREATE TABLE IF NOT EXISTS ITRole (
    RoleID      INT NOT NULL AUTO_INCREMENT,
    RoleName    VARCHAR(100) NOT NULL,   -- e.g. 'Frontend Developer'
    RoleCategory VARCHAR(50) NOT NULL,  -- e.g. 'Development', 'Data', 'Cloud', 'Security'
    PRIMARY KEY (RoleID),
    UNIQUE KEY uq_role_name (RoleName)
);

-- Seed with common IT roles
INSERT IGNORE INTO ITRole (RoleName, RoleCategory) VALUES
('Frontend Developer',      'Development'),
('Backend Developer',       'Development'),
('Full Stack Developer',    'Development'),
('Mobile Developer',        'Development'),
('DevOps Engineer',         'Infrastructure'),
('Cloud Architect',         'Infrastructure'),
('Database Administrator',  'Infrastructure'),
('Data Scientist',          'Data'),
('Data Engineer',           'Data'),
('Machine Learning Engineer','Data'),
('Cybersecurity Analyst',   'Security'),
('Penetration Tester',      'Security'),
('QA Engineer',             'Quality'),
('UI/UX Designer',          'Design'),
('Product Manager',         'Management'),
('Scrum Master',            'Management'),
('Systems Analyst',         'Management');


-- ============================================================
--  SKILLS LOOKUP TABLE
--  e.g. Python, React, AWS, Docker...
-- ============================================================
CREATE TABLE IF NOT EXISTS Skill (
    SkillID     INT NOT NULL AUTO_INCREMENT,
    SkillName   VARCHAR(100) NOT NULL,
    Category    VARCHAR(50) NOT NULL,   -- e.g. 'Language', 'Framework', 'Cloud', 'Tool'
    PRIMARY KEY (SkillID),
    UNIQUE KEY uq_skill_name (SkillName)
);

-- Seed with common IT skills
INSERT IGNORE INTO Skill (SkillName, Category) VALUES
('Python',          'Language'),
('JavaScript',      'Language'),
('TypeScript',      'Language'),
('Java',            'Language'),
('C#',              'Language'),
('Go',              'Language'),
('Rust',            'Language'),
('React',           'Framework'),
('Vue.js',          'Framework'),
('Angular',         'Framework'),
('Node.js',         'Framework'),
('Django',          'Framework'),
('Spring Boot',     'Framework'),
('AWS',             'Cloud'),
('Azure',           'Cloud'),
('Google Cloud',    'Cloud'),
('Docker',          'Tool'),
('Kubernetes',      'Tool'),
('PostgreSQL',      'Database'),
('MySQL',           'Database'),
('MongoDB',         'Database'),
('Redis',           'Database'),
('TensorFlow',      'ML'),
('PyTorch',         'ML');


-- ============================================================
--  MEMBER'S OWN ROLE
--  Each member declares what they are
-- ============================================================
ALTER TABLE MemberProfile
    ADD COLUMN IF NOT EXISTS RoleID         INT NULL,
    ADD COLUMN IF NOT EXISTS YearsExp       INT NULL,           -- years of experience
    ADD COLUMN IF NOT EXISTS Latitude       DECIMAL(9,6) NULL,
    ADD COLUMN IF NOT EXISTS Longitude      DECIMAL(9,6) NULL,
    ADD FOREIGN KEY (RoleID) REFERENCES ITRole(RoleID);


-- ============================================================
--  MEMBER SKILLS
--  What technologies/skills the member has
-- ============================================================
CREATE TABLE IF NOT EXISTS MemberSkill (
    MemberID        INT NOT NULL,
    SkillID         INT NOT NULL,
    ProficiencyLevel ENUM('Beginner', 'Intermediate', 'Advanced', 'Expert') NOT NULL,
    PRIMARY KEY (MemberID, SkillID),
    FOREIGN KEY (MemberID) REFERENCES Member(ID),
    FOREIGN KEY (SkillID)  REFERENCES Skill(SkillID)
);


-- ============================================================
--  MEMBER PREFERENCES
--  What they're looking for in a match
--  (replaces MinAge/MaxAge with IT role preferences)
-- ============================================================
DROP TABLE IF EXISTS MemberPreferences;

CREATE TABLE MemberPreferences (
    MemberID            INT NOT NULL,

    -- Role preference: what role are they looking for?
    -- NULL = open to any role
    PreferredRoleID     INT NULL,

    -- Category preference: e.g. open to anyone in 'Data' roles
    -- NULL = open to any category
    PreferredCategory   VARCHAR(50) NULL,

    -- Experience range preference (like min/max age but for years of exp)
    MinYearsExp         INT NOT NULL DEFAULT 0,
    MaxYearsExp         INT NOT NULL DEFAULT 30,

    -- Still keep gender preference (it's still a dating app)
    GenderPref          VARCHAR(20) NULL,

    -- Location radius
    MaxDistanceKm       INT NOT NULL DEFAULT 100,

    PRIMARY KEY (MemberID),
    FOREIGN KEY (MemberID)        REFERENCES Member(ID),
    FOREIGN KEY (PreferredRoleID) REFERENCES ITRole(RoleID)
);


-- ============================================================
--  KEEP THESE FROM BEFORE (unchanged)
-- ============================================================

-- MemberInteraction (like/pass/superlike) — no change needed
CREATE TABLE IF NOT EXISTS MemberInteraction (
    InteractionID   INT NOT NULL AUTO_INCREMENT,
    MemberID        INT NOT NULL,
    TargetID        INT NOT NULL,
    Action          ENUM('like','pass','superlike') NOT NULL,
    ActionedAt      DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (InteractionID),
    UNIQUE KEY uq_interaction (MemberID, TargetID),
    FOREIGN KEY (MemberID) REFERENCES Member(ID),
    FOREIGN KEY (TargetID) REFERENCES Member(ID)
);
-- UserFeed — no change needed
CREATE TABLE IF NOT EXISTS UserFeed (
    MemberID        INT NOT NULL,
    Rank            INT NOT NULL,
    CandidateID     INT NOT NULL,
    Score           FLOAT NOT NULL,
    IsStableMatch   TINYINT(1) DEFAULT 0,
    RefreshedAt     DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (MemberID, Rank),
    INDEX idx_feed_member (MemberID)
);
-- CompatibilityScores — no change needed
CREATE TABLE IF NOT EXISTS CompatibilityScores (
    MemberID        INT NOT NULL,
    CandidateID     INT NOT NULL,
    Score           FLOAT NOT NULL,
    ComputedAt      DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (MemberID, CandidateID),
    INDEX idx_member_score (MemberID, Score DESC)   -- critical for ranking speed
);


-- ============================================================
--  EXAMPLE DATA — how it all fits together
-- ============================================================

-- Member is a Frontend Developer with 3 years exp
-- UPDATE MemberProfile SET RoleID = 1, YearsExp = 3 WHERE MemberID = 1;

-- Member has React and JavaScript skills at Advanced level
-- INSERT INTO MemberSkill VALUES (1, 7, 'Advanced'), (1, 2, 'Advanced');

-- Member is looking for a Backend Developer, 2-8 years exp, within 50km
-- INSERT INTO MemberPreferences VALUES (1, 2, NULL, 2, 8, NULL, 50);
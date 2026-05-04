CREATE TABLE Reviews (
    ReviewID INT AUTO_INCREMENT PRIMARY KEY,
    MemberID INT,
    Rating INT CHECK (Rating BETWEEN 1 AND 5),
    Comment VARCHAR(255),

    CONSTRAINT FK_Member
        FOREIGN KEY (MemberID)
        REFERENCES Members(MemberID),

    CONSTRAINT UQ_Member UNIQUE (MemberID)
);
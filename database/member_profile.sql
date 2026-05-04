CREATE TABLE MemberProfile (
    MemberProfileID INT NOT NULL AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    NickName VARCHAR(50) NOT NULL,
    Salutation VARCHAR(20) NOT NULL,
    Gender VARCHAR(20) NOT NULL,
    Description MEDIUMTEXT,
    IsOnline BOOLEAN DEFAULT FALSE,
    Photo LONGBLOB,
    MemberID INT NOT NULL,
    City VARCHAR(100) NOT NULL,
    Province VARCHAR(100) NOT NULL,
    Country VARCHAR(100) NOT NULL,
    MemberType VARCHAR(10) NOT NULL DEFAULT 'Free' CHECK (MemberType IN ('Free', 'Paid')),
    PRIMARY KEY (MemberProfileID),
    FOREIGN KEY (MemberID) REFERENCES Member(ID)
);

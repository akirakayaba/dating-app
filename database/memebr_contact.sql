CREATE TABLE MemberContactDetails (
    MemberContactDetailsID INT NOT NULL AUTO_INCREMENT,
    PreferredContactMethod VARCHAR(50) NOT NULL,
    ContactIdentifier VARCHAR(255) NOT NULL,
    MemberID INT NOT NULL,
    PRIMARY KEY (MemberContactDetailsID),
    FOREIGN KEY (MemberID) REFERENCES Member(ID)
);
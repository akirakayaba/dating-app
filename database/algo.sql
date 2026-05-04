-- ============================================================
--  UPDATED SCORING PROCEDURE — IT Dating App
--
--  Score breakdown (100 pts total):
--  ┌─────────────────────────────────┬─────────┐
--  │ Factor                          │ Max Pts │
--  ├─────────────────────────────────┼─────────┤
--  │ Preferred role match            │   30    │
--  │ Preferred role category match   │   15    │
--  │ Shared skills (complement/same) │   25    │
--  │ Experience range match          │   15    │
--  │ Distance                        │   10    │
--  │ Like-back boost                 │   15    │  (can exceed 100)
--  └─────────────────────────────────┴─────────┘
-- ============================================================
 
DROP PROCEDURE IF EXISTS compute_compatibility_scores;
 
DELIMITER $$
 
CREATE PROCEDURE compute_compatibility_scores()
BEGIN
 
    TRUNCATE TABLE CompatibilityScores;
 
    INSERT INTO CompatibilityScores (MemberID, CandidateID, Score)
    SELECT
        u.MemberID,
        c.MemberID AS CandidateID,
 
        -- ── ROLE MATCH (max 30 pts) ───────────────────────────────────
        -- Full points if candidate is exactly the role they want
        -- Partial points if candidate is in the preferred category
        CASE
            WHEN p.PreferredRoleID IS NOT NULL
             AND c.RoleID = p.PreferredRoleID                  THEN 30.0
            WHEN p.PreferredCategory IS NOT NULL
             AND cr.RoleCategory = p.PreferredCategory         THEN 15.0
            WHEN p.PreferredRoleID IS NULL
             AND p.PreferredCategory IS NULL                   THEN 10.0  -- open to anyone, base pts
            ELSE 0.0
        END
 
        -- ── SHARED SKILLS (max 25 pts) ────────────────────────────────
        -- Skills in common = compatibility signal
        -- 5 pts per shared skill, capped at 25
        + LEAST(25.0, IFNULL(sk.shared_count, 0) * 5.0)
 
        -- ── EXPERIENCE RANGE MATCH (max 15 pts) ──────────────────────
        -- Like min/max age — are they in the experience range I want?
        + CASE
            WHEN c.YearsExp BETWEEN p.MinYearsExp AND p.MaxYearsExp THEN 15.0
            -- Partial credit if slightly outside range (within 2 years)
            WHEN c.YearsExp BETWEEN (p.MinYearsExp - 2) AND (p.MaxYearsExp + 2) THEN 7.0
            ELSE 0.0
          END
 
        -- ── DISTANCE SCORE (max 10 pts) ───────────────────────────────
        + GREATEST(0,
            10.0 * (1.0 - (
                6371 * 2 * ASIN(SQRT(
                    POW(SIN(RADIANS(c.Latitude  - u.Latitude)  / 2), 2) +
                    COS(RADIANS(u.Latitude)) * COS(RADIANS(c.Latitude)) *
                    POW(SIN(RADIANS(c.Longitude - u.Longitude) / 2), 2)
                ))
            / NULLIF(p.MaxDistanceKm, 0)))
          )
 
        -- ── LIKE-BACK BOOST (15 pts) ──────────────────────────────────
        + IFNULL(lb.boost, 0)
 
        AS Score
 
    FROM MemberProfile u
 
    -- ── CANDIDATE POOL ───────────────────────────────────────────────
    JOIN MemberProfile c
        ON u.MemberID <> c.MemberID
 
    -- ── CANDIDATE'S ROLE (for category check) ────────────────────────
    JOIN ITRole cr
        ON cr.RoleID = c.RoleID
 
    -- ── USER PREFERENCES ─────────────────────────────────────────────
    JOIN MemberPreferences p
        ON  p.MemberID = u.MemberID
        AND (p.GenderPref IS NULL OR c.Gender = p.GenderPref)
        AND c.YearsExp >= (p.MinYearsExp - 2)   -- soft outer bound pre-filter
        AND c.YearsExp <= (p.MaxYearsExp + 2)
 
    -- ── SHARED SKILLS ────────────────────────────────────────────────
    LEFT JOIN (
        SELECT
            ms1.MemberID                AS MemberID,
            ms2.MemberID                AS CandidateID,
            COUNT(*)                    AS shared_count
        FROM MemberSkill ms1
        JOIN MemberSkill ms2
            ON  ms1.SkillID   = ms2.SkillID
            AND ms1.MemberID <> ms2.MemberID
        GROUP BY ms1.MemberID, ms2.MemberID
    ) sk
        ON  sk.MemberID    = u.MemberID
        AND sk.CandidateID = c.MemberID
 
    -- ── LIKE-BACK BOOST ──────────────────────────────────────────────
    LEFT JOIN (
        SELECT
            TargetID AS MemberID,
            MemberID AS CandidateID,
            15.0     AS boost
        FROM MemberInteraction
        WHERE Action IN ('like', 'superlike')
    ) lb
        ON  lb.MemberID    = u.MemberID
        AND lb.CandidateID = c.MemberID
 
    -- ── WHERE: distance bounding box + exclude passed ─────────────────
    WHERE
        ABS(u.Latitude  - c.Latitude)  <= (p.MaxDistanceKm / 111.0)
        AND ABS(u.Longitude - c.Longitude) <= (p.MaxDistanceKm / 111.0)
        AND NOT EXISTS (
            SELECT 1 FROM MemberInteraction mi
            WHERE mi.MemberID = u.MemberID
              AND mi.TargetID = c.MemberID
              AND mi.Action   = 'pass'
        )
 
    HAVING Score > 0;
 
END$$
 
DELIMITER ;
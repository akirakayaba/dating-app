-- ============================================================
--  RUN THIS AFTER schema_updated.sql AND compute_compatibility_scores_it.sql
--  Order: 1) build_ranked_feeds  2) run_stability_pass  3) run_matching_pipeline
-- ============================================================


-- ============================================================
--  STEP 2: BUILD RANKED USER FEEDS
--  Pulls top N candidates per user from CompatibilityScores
--  Requires MySQL 8+ / MariaDB 10.2+ for ROW_NUMBER()
-- ============================================================

DROP PROCEDURE IF EXISTS build_ranked_feeds;

DELIMITER $$

CREATE PROCEDURE build_ranked_feeds(IN p_top_n INT)
BEGIN

    TRUNCATE TABLE UserFeed;

    INSERT INTO UserFeed (MemberID, Rank, CandidateID, Score, RefreshedAt)
    SELECT
        MemberID,
        rn      AS `Rank`,
        CandidateID,
        Score,
        NOW()
    FROM (
        SELECT
            MemberID,
            CandidateID,
            Score,
            ROW_NUMBER() OVER (
                PARTITION BY MemberID
                ORDER BY Score DESC
            ) AS rn
        FROM CompatibilityScores
    ) ranked
    WHERE rn <= p_top_n;

END$$

DELIMITER ;


-- ============================================================
--  STEP 3: GS STABILITY PASS
--  Flags mutual top-rank matches as "High Compatibility"
--  shown as a badge in the app
-- ============================================================

DROP PROCEDURE IF EXISTS run_stability_pass;

DELIMITER $$

CREATE PROCEDURE run_stability_pass(IN p_gs_rank INT)
BEGIN

    -- Reset all flags first
    UPDATE UserFeed SET IsStableMatch = 0;

    -- Flag pairs where both appear in each other's top N
    UPDATE UserFeed uf
    JOIN UserFeed uf_mirror
        ON  uf_mirror.MemberID    = uf.CandidateID
        AND uf_mirror.CandidateID = uf.MemberID
        AND uf_mirror.Rank        <= p_gs_rank
    SET uf.IsStableMatch = 1
    WHERE uf.Rank <= p_gs_rank;

END$$

DELIMITER ;


-- ============================================================
--  MASTER PIPELINE — call this from Node.js on a schedule
--
--  Parameters:
--    p_top_n   — how many candidates per user feed  (recommended: 100)
--    p_gs_rank — top N considered for stable badge  (recommended: 10)
--
--  Usage:
--    CALL run_matching_pipeline(100, 10);
-- ============================================================

DROP PROCEDURE IF EXISTS run_matching_pipeline;

DELIMITER $$

CREATE PROCEDURE run_matching_pipeline(
    IN p_top_n   INT,
    IN p_gs_rank INT
)
BEGIN
    CALL compute_compatibility_scores();
    CALL build_ranked_feeds(p_top_n);
    CALL run_stability_pass(p_gs_rank);
END$$

DELIMITER ;


-- ============================================================
--  INDEXES — run once, big impact on pipeline speed
--  Skip any that already exist
-- ============================================================

-- MemberProfile
ALTER TABLE MemberProfile
    ADD INDEX IF NOT EXISTS idx_profile_geo    (Latitude, Longitude),
    ADD INDEX IF NOT EXISTS idx_profile_role   (RoleID),
    ADD INDEX IF NOT EXISTS idx_profile_exp    (YearsExp),
    ADD INDEX IF NOT EXISTS idx_profile_gender (Gender);

-- MemberPreferences
ALTER TABLE MemberPreferences
    ADD INDEX IF NOT EXISTS idx_pref_member (MemberID);

-- MemberSkill
ALTER TABLE MemberSkill
    ADD INDEX IF NOT EXISTS idx_skill_member (MemberID),
    ADD INDEX IF NOT EXISTS idx_skill_skill  (SkillID);

-- MemberInteraction
ALTER TABLE MemberInteraction
    ADD INDEX IF NOT EXISTS idx_interaction_member (MemberID, Action),
    ADD INDEX IF NOT EXISTS idx_interaction_target (TargetID, Action);

-- CompatibilityScores
ALTER TABLE CompatibilityScores
    ADD INDEX IF NOT EXISTS idx_score_lookup (MemberID, Score DESC);
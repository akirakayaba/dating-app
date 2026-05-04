import pool from './connection.js'
import bcrypt from 'bcrypt'

// ── EXISTING FUNCTIONS (unchanged) ───────────────────────────────────────────

export async function listTables() {
  try {
    const [tables] = await pool.execute(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_SCHEMA = 'u209062360_syncup';
    `);
    return [tables]
  } catch (err) {
    console.error("Error fetching tables:", err);
  }
}

export async function add_member(user) {
  const existing = await check_login(user.Email);
  if (existing.length > 0) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(user.Password, 10);
  const userToInsert = {
    Email      : user.Email,
    Password   : hashedPassword,
    DateOfBirth: user.DateOfBirth
  };

  const [result] = await pool.query('INSERT INTO Member SET ?', userToInsert);
  return result.insertId;
}

export async function check_login(email) {
  const [user] = await pool.execute(
    'SELECT ID, Email, Password FROM Member WHERE Email = ?',
    [email]
  );
  return user;
}

export async function create_profile(user) {
  const [result] = await pool.query('INSERT INTO MemberProfile SET ?', user);
  return { memberProfileId: result.insertId };
}

export async function get_stats(){
  const [freeMembers] = await pool.execute('SELECT MemberID, FirstName, LastName  FROM MemberProfile WHERE MemberType = "Free"');
  const [paidMembers] = await pool.execute('SELECT MemberID, FirstName, LastName  FROM MemberProfile WHERE MemberType = "Paid"');

  return{
    free: {
      count : freeMembers.length,
      members: freeMembers
    },
    paid: {
      count : paidMembers.length,
      members: paidMembers
    }
  }
}
export async function update_profile(id, updateFields) {
  try {
    const [result] = await pool.query(
      'UPDATE MemberProfile SET ? WHERE MemberProfileID = ?',
      [updateFields, id]
    );
    return { success: result.affectedRows > 0, affectedRows: result.affectedRows };
  } catch (err) {
    console.error(err);
    throw err;
  }
}
/*helper for rating api */
export async function add_rating(rating){
  try{
    const [result] = await pool.query('INSERT INTO Reviews SET ?', rating);
    return {reviewID: result.insertId};

  }catch(err){
    throw err;
  }
}
export async function get_profile(_id) {
  try {
    const [result] = await pool.execute(
      'SELECT * FROM MemberProfile WHERE MemberID = ?',
      [_id]
    );
    return [result];
  } catch (err) {
    console.error(err);
    throw err;
  }
}


// ── NEW: MATCHING FUNCTIONS ───────────────────────────────────────────────────

/**
 * Runs the full matching pipeline (scoring → ranking → stability pass)
 * Called by the nightly scheduler — NOT by an API route directly
 */
export async function run_matching_pipeline(topN = 100, gsRank = 10) {
  await pool.execute('CALL run_matching_pipeline(?, ?)', [topN, gsRank]);
}

/**
 * Get a user's ranked feed — paginated
 * Returns candidates ordered by compatibility score
 * stableOnly: if true, returns only mutual high-compatibility matches
 */
export async function get_feed(memberId, page = 1, pageSize = 20, stableOnly = false) {
  const offset = (page - 1) * pageSize;

  const stableFilter = stableOnly ? 'AND uf.IsStableMatch = 1' : '';

  const [rows] = await pool.execute(`
    SELECT
      uf.Rank,
      uf.Score,
      uf.IsStableMatch,
      mp.MemberID,
      mp.FirstName,
      mp.NickName,
      mp.Gender,
      mp.City,
      mp.Province,
      mp.Country,
      mp.Description,
      mp.YearsExp,
      ir.RoleName,
      ir.RoleCategory
    FROM UserFeed uf
    JOIN MemberProfile mp ON mp.MemberID    = uf.CandidateID
    JOIN ITRole        ir ON ir.RoleID      = mp.RoleID
    WHERE uf.MemberID = ?
    ${stableFilter}
    ORDER BY uf.Rank
    LIMIT ? OFFSET ?
  `, [memberId, pageSize, offset]);

  return rows;
}

/**
 * Record a swipe action (like / pass / superlike)
 * Uses INSERT ... ON DUPLICATE KEY so re-swiping updates the action
 */
export async function record_interaction(memberId, targetId, action) {
  await pool.execute(`
    INSERT INTO MemberInteraction (MemberID, TargetID, Action)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE Action = VALUES(Action), ActionedAt = NOW()
  `, [memberId, targetId, action]);
}

/**
 * Get all mutual likes (both users liked each other)
 * These are your confirmed matches shown in a "Matches" tab
 */
export async function get_all_mutual_likes(){
  const[rows] = await pool.execute(`SELECT DISTINCT
  mi_me.MemberID   AS Member1ID,
  mi_me.TargetID   AS Member2ID
FROM MemberInteraction mi_me
JOIN MemberInteraction mi_them
  ON  mi_them.MemberID = mi_me.TargetID
  AND mi_them.TargetID = mi_me.MemberID
  AND mi_them.Action   IN ('like', 'superlike')
WHERE mi_me.Action IN ('like', 'superlike')
  AND mi_me.MemberID < mi_me.TargetID;
`)
return rows;
}
export async function get_mutual_likes(memberId) {
  const [rows] = await pool.execute(`
    SELECT
      mp.MemberID,
      mp.FirstName,
      mp.NickName,
      mp.City,
      ir.RoleName,
      mi_them.ActionedAt AS MatchedAt
    FROM MemberInteraction mi_me
    JOIN MemberInteraction mi_them
      ON  mi_them.MemberID = mi_me.TargetID
      AND mi_them.TargetID = mi_me.MemberID
      AND mi_them.Action   IN ('like', 'superlike')
    JOIN MemberProfile mp ON mp.MemberID = mi_me.TargetID
    JOIN ITRole        ir ON ir.RoleID   = mp.RoleID
    WHERE mi_me.MemberID = ?
      AND mi_me.Action   IN ('like', 'superlike')
    ORDER BY mi_them.ActionedAt DESC
  `, [memberId]);

  return rows;
}


/**
 * Save or update or get member's IT preferences
 */
export async function get_preferences(id){
  const [pref] = await pool.execute(`SELECT * FROM MemberPreferences WHERE MemberID = ?`, [id])
  return pref;
}
export async function add_Contacts(id, preferredContactMethod, contactIdentifier) {
  const [c] = await pool.execute(
    `INSERT INTO MemberContactDetails (PreferredContactMethod, ContactIdentifier, MemberID) 
     VALUES (?, ?, ?)`,
    [preferredContactMethod, contactIdentifier, id]
  );
  return c;
}

export async function get_Contacts(id) {
  const [rows] = await pool.execute(
    `SELECT * FROM MemberContactDetails WHERE MemberID = ?`,
    [id]
  );
  return rows;
}

export async function get_MemberSkills(id){
  const [pref] = await pool.execute(`SELECT * FROM MemberSkill WHERE MemberID = ?`, [id])
  return pref;
}
export async function save_preferences(memberId, prefs) {
  await pool.execute(`
    INSERT INTO MemberPreferences
      (MemberID, PreferredRoleID, PreferredCategory, MinYearsExp, MaxYearsExp, GenderPref, MaxDistanceKm)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      PreferredRoleID   = VALUES(PreferredRoleID),
      PreferredCategory = VALUES(PreferredCategory),
      MinYearsExp       = VALUES(MinYearsExp),
      MaxYearsExp       = VALUES(MaxYearsExp),
      GenderPref        = VALUES(GenderPref),
      MaxDistanceKm     = VALUES(MaxDistanceKm)
  `, [
    memberId,
    prefs.preferredRoleId   ?? null,
    prefs.preferredCategory ?? null,
    prefs.minYearsExp       ?? 0,
    prefs.maxYearsExp       ?? 30,
    prefs.genderPref        ?? null,
    prefs.maxDistanceKm     ?? 100
  ]);
}

/**
 * Save member's skills (replaces existing skills)
 */
export async function save_skills(memberId, skills) {
  // skills = [{ skillId: 1, proficiencyLevel: 'Advanced' }, ...]
  await pool.execute(
    'DELETE FROM MemberSkill WHERE MemberID = ?',
    [memberId]
  );

  if (skills.length === 0) return;

  const values = skills.map(s => [memberId, s.skillId, s.proficiencyLevel]);
  await pool.query(
    'INSERT INTO MemberSkill (MemberID, SkillID, ProficiencyLevel) VALUES ?',
    [values]
  );
}

/**
 * Get all available IT roles (for frontend dropdowns)
 */
export async function get_roles() {
  const [rows] = await pool.execute(
    'SELECT RoleID, RoleName, RoleCategory FROM ITRole ORDER BY RoleCategory, RoleName'
  );
  return rows;
}

/**
 * Get all available skills (for frontend dropdowns)
 */
export async function get_skills() {
  const [rows] = await pool.execute(
    'SELECT SkillID, SkillName, Category FROM Skill ORDER BY Category, SkillName'
  );
  return rows;
}
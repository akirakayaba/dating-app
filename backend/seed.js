/**
 * Seed script — creates 12 demo users for local testing.
 * Safe to run multiple times (skips existing emails, patches missing data).
 *
 * Usage:  node seed.js
 */

import pool   from './data/connection.js'
import bcrypt from 'bcrypt'

// Approximate city coordinates
const COORDS = {
  Toronto:   { lat:  43.6532, lng: -79.3832 },
  Vancouver: { lat:  49.2827, lng: -123.1207 },
  Montreal:  { lat:  45.5017, lng: -73.5673 },
  Calgary:   { lat:  51.0447, lng: -114.0719 },
  Waterloo:  { lat:  43.4668, lng: -80.5164 },
  Ottawa:    { lat:  45.4215, lng: -75.6972 },
  Edmonton:  { lat:  53.5461, lng: -113.4938 },
}

const USERS = [
  {
    email: 'alex.chen@demo.com',
    dob:   '1995-03-12',
    profile: {
      FirstName: 'Alex',    LastName: 'Chen',     NickName: 'DevKing',
      Salutation: 'Mr.',    Gender: 'Male',
      City: 'Toronto',      Province: 'Ontario',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 1,  YearsExp: 5,
      ...COORDS.Toronto,
      Description: 'Full-stack dev obsessed with clean architecture and coffee.',
    },
    skills: [
      { SkillID: 8,  ProficiencyLevel: 'Expert'       },
      { SkillID: 3,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 9,  ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Development', MinYearsExp: 2, MaxYearsExp: 12, GenderPref: null,     MaxDistanceKm: 100 },
  },
  {
    email: 'sara.patel@demo.com',
    dob:   '1993-07-22',
    profile: {
      FirstName: 'Sara',    LastName: 'Patel',    NickName: 'CloudNinja',
      Salutation: 'Ms.',    Gender: 'Female',
      City: 'Vancouver',    Province: 'BC',       Country: 'Canada',
      MemberType: 'Paid',   RoleID: 6,  YearsExp: 8,
      ...COORDS.Vancouver,
      Description: 'AWS certified architect. I automate everything I can.',
    },
    skills: [
      { SkillID: 14, ProficiencyLevel: 'Expert'       },
      { SkillID: 17, ProficiencyLevel: 'Advanced'     },
      { SkillID: 18, ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Infrastructure', MinYearsExp: 3, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 150 },
  },
  {
    email: 'marcus.lee@demo.com',
    dob:   '1997-11-05',
    profile: {
      FirstName: 'Marcus',  LastName: 'Lee',      NickName: 'DataWiz',
      Salutation: 'Mr.',    Gender: 'Male',
      City: 'Montreal',     Province: 'Quebec',   Country: 'Canada',
      MemberType: 'Paid',   RoleID: 8,  YearsExp: 4,
      ...COORDS.Montreal,
      Description: 'ML engineer turning raw data into decisions.',
    },
    skills: [
      { SkillID: 1,  ProficiencyLevel: 'Expert'       },
      { SkillID: 23, ProficiencyLevel: 'Advanced'     },
      { SkillID: 19, ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Data', MinYearsExp: 0, MaxYearsExp: 10, GenderPref: null, MaxDistanceKm: 200 },
  },
  {
    email: 'priya.nair@demo.com',
    dob:   '1994-09-18',
    profile: {
      FirstName: 'Priya',   LastName: 'Nair',     NickName: 'SecOps',
      Salutation: 'Ms.',    Gender: 'Female',
      City: 'Calgary',      Province: 'Alberta',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 11, YearsExp: 7,
      ...COORDS.Calgary,
      Description: 'Penetration tester by day, CTF competitor by night.',
    },
    skills: [
      { SkillID: 1,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 6,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 17, ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Security', MinYearsExp: 2, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 200 },
  },
  {
    email: 'jordan.kim@demo.com',
    dob:   '1998-02-28',
    profile: {
      FirstName: 'Jordan',  LastName: 'Kim',      NickName: 'FullStackJ',
      Salutation: 'Mx.',    Gender: 'Non-binary',
      City: 'Toronto',      Province: 'Ontario',  Country: 'Canada',
      MemberType: 'Free',   RoleID: 3,  YearsExp: 3,
      ...COORDS.Toronto,
      Description: 'Building products end-to-end. Love open source.',
    },
    skills: [
      { SkillID: 2,  ProficiencyLevel: 'Expert'       },
      { SkillID: 11, ProficiencyLevel: 'Advanced'     },
      { SkillID: 8,  ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Development', MinYearsExp: 0, MaxYearsExp: 10, GenderPref: null, MaxDistanceKm: 100 },
  },
  {
    email: 'maya.singh@demo.com',
    dob:   '1996-06-14',
    profile: {
      FirstName: 'Maya',    LastName: 'Singh',    NickName: 'NeuralMaya',
      Salutation: 'Ms.',    Gender: 'Female',
      City: 'Waterloo',     Province: 'Ontario',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 10, YearsExp: 5,
      ...COORDS.Waterloo,
      Description: 'Research background in NLP. Now shipping models to prod.',
    },
    skills: [
      { SkillID: 1,  ProficiencyLevel: 'Expert'       },
      { SkillID: 24, ProficiencyLevel: 'Expert'       },
      { SkillID: 23, ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Data', MinYearsExp: 2, MaxYearsExp: 12, GenderPref: null, MaxDistanceKm: 150 },
  },
  {
    email: 'ryan.park@demo.com',
    dob:   '1992-12-03',
    profile: {
      FirstName: 'Ryan',    LastName: 'Park',     NickName: 'JavaRyan',
      Salutation: 'Mr.',    Gender: 'Male',
      City: 'Ottawa',       Province: 'Ontario',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 2,  YearsExp: 10,
      ...COORDS.Ottawa,
      Description: 'Java veteran. Microservices, distributed systems, clean code.',
    },
    skills: [
      { SkillID: 4,  ProficiencyLevel: 'Expert'       },
      { SkillID: 13, ProficiencyLevel: 'Expert'       },
      { SkillID: 20, ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Development', MinYearsExp: 3, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 150 },
  },
  {
    email: 'emma.wilson@demo.com',
    dob:   '1995-08-30',
    profile: {
      FirstName: 'Emma',    LastName: 'Wilson',   NickName: 'OpsEmma',
      Salutation: 'Ms.',    Gender: 'Female',
      City: 'Vancouver',    Province: 'BC',       Country: 'Canada',
      MemberType: 'Paid',   RoleID: 5,  YearsExp: 6,
      ...COORDS.Vancouver,
      Description: 'I make sure the deploys never fail. CI/CD everything.',
    },
    skills: [
      { SkillID: 17, ProficiencyLevel: 'Expert'       },
      { SkillID: 18, ProficiencyLevel: 'Expert'       },
      { SkillID: 14, ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Infrastructure', MinYearsExp: 0, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 150 },
  },
  {
    email: 'liam.torres@demo.com',
    dob:   '1999-04-19',
    profile: {
      FirstName: 'Liam',    LastName: 'Torres',   NickName: 'MobileLiam',
      Salutation: 'Mr.',    Gender: 'Male',
      City: 'Toronto',      Province: 'Ontario',  Country: 'Canada',
      MemberType: 'Free',   RoleID: 4,  YearsExp: 2,
      ...COORDS.Toronto,
      Description: 'React Native dev. Ships to both stores, no excuses.',
    },
    skills: [
      { SkillID: 3,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 8,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 2,  ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Development', MinYearsExp: 0, MaxYearsExp: 8, GenderPref: null, MaxDistanceKm: 100 },
  },
  {
    email: 'sofia.martinez@demo.com',
    dob:   '1994-01-25',
    profile: {
      FirstName: 'Sofia',   LastName: 'Martinez', NickName: 'DataSofia',
      Salutation: 'Ms.',    Gender: 'Female',
      City: 'Calgary',      Province: 'Alberta',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 9,  YearsExp: 6,
      ...COORDS.Calgary,
      Description: 'Pipelines, warehouses, and dashboards. Data never sleeps.',
    },
    skills: [
      { SkillID: 1,  ProficiencyLevel: 'Expert'       },
      { SkillID: 19, ProficiencyLevel: 'Expert'       },
      { SkillID: 21, ProficiencyLevel: 'Advanced'     },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Data', MinYearsExp: 2, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 200 },
  },
  {
    email: 'kai.johnson@demo.com',
    dob:   '1997-05-07',
    profile: {
      FirstName: 'Kai',     LastName: 'Johnson',  NickName: 'DesignKai',
      Salutation: 'Mx.',    Gender: 'Non-binary',
      City: 'Montreal',     Province: 'Quebec',   Country: 'Canada',
      MemberType: 'Free',   RoleID: 14, YearsExp: 4,
      ...COORDS.Montreal,
      Description: 'Design systems and Figma files that devs actually love.',
    },
    skills: [
      { SkillID: 2,  ProficiencyLevel: 'Intermediate' },
      { SkillID: 9,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 8,  ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Development', MinYearsExp: 0, MaxYearsExp: 10, GenderPref: null, MaxDistanceKm: 150 },
  },
  {
    email: 'noah.brown@demo.com',
    dob:   '1993-10-11',
    profile: {
      FirstName: 'Noah',    LastName: 'Brown',    NickName: 'QANoah',
      Salutation: 'Mr.',    Gender: 'Male',
      City: 'Edmonton',     Province: 'Alberta',  Country: 'Canada',
      MemberType: 'Paid',   RoleID: 13, YearsExp: 8,
      ...COORDS.Edmonton,
      Description: 'If it can break, I will find it. Automation-first QA.',
    },
    skills: [
      { SkillID: 1,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 3,  ProficiencyLevel: 'Advanced'     },
      { SkillID: 2,  ProficiencyLevel: 'Intermediate' },
    ],
    prefs: { PreferredRoleID: null, PreferredCategory: 'Quality', MinYearsExp: 0, MaxYearsExp: 15, GenderPref: null, MaxDistanceKm: 200 },
  },
]

const PASSWORD = 'Password123'

// ── Helpers ───────────────────────────────────────────────────────────────────

function profileRow(p) {
  return {
    FirstName:   p.FirstName,
    LastName:    p.LastName,
    NickName:    p.NickName,
    Salutation:  p.Salutation,
    Gender:      p.Gender,
    City:        p.City,
    Province:    p.Province,
    Country:     p.Country,
    MemberType:  p.MemberType,
    RoleID:      p.RoleID,
    YearsExp:    p.YearsExp,
    Latitude:    p.lat,
    Longitude:   p.lng,
    Description: p.Description,
  }
}

// ── Seed ──────────────────────────────────────────────────────────────────────

async function seed() {
  const hashed  = await bcrypt.hash(PASSWORD, 10)
  let created   = 0
  let patched   = 0

  for (const user of USERS) {
    const [existing] = await pool.execute(
      'SELECT ID FROM Member WHERE Email = ?',
      [user.email]
    )

    if (existing.length > 0) {
      const memberId = existing[0].ID

      // Patch: add coords if missing
      await pool.execute(
        `UPDATE MemberProfile
            SET Latitude = ?, Longitude = ?
          WHERE MemberID = ? AND (Latitude IS NULL OR Longitude IS NULL)`,
        [user.profile.lat, user.profile.lng, memberId]
      )

      // Patch: add preferences if missing
      await pool.execute(
        `INSERT IGNORE INTO MemberPreferences
           (MemberID, PreferredRoleID, PreferredCategory, MinYearsExp, MaxYearsExp, GenderPref, MaxDistanceKm)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          memberId,
          user.prefs.PreferredRoleID,
          user.prefs.PreferredCategory,
          user.prefs.MinYearsExp,
          user.prefs.MaxYearsExp,
          user.prefs.GenderPref,
          user.prefs.MaxDistanceKm,
        ]
      )

      console.log(`  patch ${user.email}`)
      patched++
      continue
    }

    // Insert Member
    const [memberResult] = await pool.query('INSERT INTO Member SET ?', {
      Email:       user.email,
      Password:    hashed,
      DateOfBirth: user.dob,
    })
    const memberId = memberResult.insertId

    // Insert MemberProfile (with coordinates)
    await pool.query('INSERT INTO MemberProfile SET ?', {
      ...profileRow(user.profile),
      MemberID: memberId,
    })

    // Insert MemberSkill
    const skillValues = user.skills.map(s => [memberId, s.SkillID, s.ProficiencyLevel])
    await pool.query(
      'INSERT INTO MemberSkill (MemberID, SkillID, ProficiencyLevel) VALUES ?',
      [skillValues]
    )

    // Insert MemberPreferences
    await pool.query('INSERT INTO MemberPreferences SET ?', {
      MemberID:          memberId,
      PreferredRoleID:   user.prefs.PreferredRoleID,
      PreferredCategory: user.prefs.PreferredCategory,
      MinYearsExp:       user.prefs.MinYearsExp,
      MaxYearsExp:       user.prefs.MaxYearsExp,
      GenderPref:        user.prefs.GenderPref,
      MaxDistanceKm:     user.prefs.MaxDistanceKm,
    })

    console.log(`  added ${user.email} (MemberID: ${memberId})`)
    created++
  }

  console.log(`\nUsers: ${created} created, ${patched} patched.\n`)

  // Guard: remove any duplicate profiles (keeps the oldest per member)
  const [dupProfiles] = await pool.execute(`
    SELECT MemberID, MIN(MemberProfileID) AS keep, MAX(MemberProfileID) AS remove
    FROM MemberProfile
    GROUP BY MemberID
    HAVING COUNT(*) > 1
  `)
  for (const dup of dupProfiles) {
    await pool.execute(
      'DELETE FROM MemberProfile WHERE MemberID = ? AND MemberProfileID = ?',
      [dup.MemberID, dup.remove]
    )
    console.log(`  fixed duplicate profile for MemberID ${dup.MemberID}`)
  }

  // Run matching pipeline
  console.log('Running matching pipeline...')
  try {
    await pool.execute('CALL run_matching_pipeline(100, 10)')
    const [feedCount] = await pool.execute('SELECT COUNT(*) AS cnt FROM UserFeed')
    console.log(`Pipeline complete — ${feedCount[0].cnt} feed entries generated.`)
  } catch (err) {
    console.error('Pipeline error:', err.message)
  }

  process.exit(0)
}

seed().catch(err => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})

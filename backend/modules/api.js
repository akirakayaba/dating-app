import express from 'express'
import cors    from 'cors'
import jwt     from 'jsonwebtoken'
import bcrypt  from 'bcrypt'
import cron    from 'node-cron'

import {
  listTables, add_member, check_login, create_profile, update_profile, get_profile,
  // matching
  run_matching_pipeline, get_feed, record_interaction, get_mutual_likes,
  save_preferences, save_skills, get_roles, get_skills, get_preferences,
  get_MemberSkills, get_Contacts,
  add_rating,
  get_stats,
  get_all_mutual_likes,
  add_Contacts
} from '../data/data.js'

const app = express()
app.use(cors());
app.use(express.json());

// ── JWT MIDDLEWARE ────────────────────────────────────────────────────────────
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).send("No token");

  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(403).send("Invalid token");
  }
};


// ── EXISTING ROUTES (unchanged) ───────────────────────────────────────────────

app.get('/', (req, res) => {
  res.send(`server initialized and currently working..`)
})

app.get('/dbTables', async (req, res) => {
  let [tables] = await listTables();
  res.json({ message: "successfully connected", data: tables })
})

app.post('/createAccount', async (req, res) => {
  try {
    const id = await add_member(req.body);
    res.send({ message: 'Account Created', memberId: id });
  } catch (err) {
    console.error(err)
    res.status(500).send(err.message)
  }
})

app.post('/login', async (req, res) => {
  const { Email, Password } = req.body;
  const users = await check_login(Email)
  if (users.length === 0) return res.status(401).send('User not found')

  const user = users[0];
  const isMatch = await bcrypt.compare(Password, user.Password);
  if (!isMatch) return res.status(401).send('Invalid password')

  const token = jwt.sign(
    { id: user.ID, email: user.Email },
    // process.env.JWT_SECRET,
    'replace_with_a_long_random_string',
    { expiresIn: '1h' }
  )
  res.send({ token });
})

app.post('/createProfile', async (req, res) => {
  try {
    const result = await create_profile(req.body)
    res.send({ message: 'profile created successfully', memberProfileId: result.memberProfileId })
  } catch (err) {
    console.error(err)
    res.status(500).send(err.message)
  }
})

app.put('/updateProfile/:id', authMiddleware, async (req, res) => {
  try {
    const result = await update_profile(req.params.id, req.body)
    res.send(result)
  } catch (err) {
    console.error(err)
    res.status(500).send(err.message)
  }
})

app.get('/getProfile/:id', authMiddleware, async (req, res) => {
  try {
    const user = await get_profile(req.params.id)
    res.send(user)
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})

/*endpoint to give a rating after a successfull match*/
app.post('/rate', authMiddleware, async(req,res)=>{
  try{
    const result = await add_rating(req.body)
    res.send(result)
  }catch(err){
    res.status(500).send(err.message);
  }
})

// ── NEW: LOOKUP ROUTES (for frontend dropdowns) ───────────────────────────────

// GET /roles — all IT roles (no auth needed, used on signup)
app.get('/roles', async (req, res) => {
  try {
    const roles = await get_roles();
    res.json(roles);
  } catch (err) {
    res.status(500).send('Database error')
  }
})

// GET /skills — all skills (no auth needed, used on signup)
app.get('/skills', async (req, res) => {
  try {
    const skills = await get_skills();
    res.json(skills);
  } catch (err) {
    res.status(500).send('Database error')
  }
})


// ── NEW: PREFERENCES & SKILLS SETUP ──────────────────────────────────────────

// POST /preferences — save what the user is looking for
// Body: { preferredRoleId, preferredCategory, minYearsExp, maxYearsExp, genderPref, maxDistanceKm }
app.post('/preferences', authMiddleware, async (req, res) => {
  try {
    await save_preferences(req.user.id, req.body);
    res.json({ message: 'Preferences saved' });
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})

// POST /mySkills — save the user's own skills
// Body: { skills: [{ skillId: 1, proficiencyLevel: 'Advanced' }, ...] }
app.post('/mySkills', authMiddleware, async (req, res) => {
  try {
    await save_skills(req.user.id, req.body.skills ?? []);
    res.json({ message: 'Skills saved' });
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})


// ── NEW: MATCHING ROUTES ──────────────────────────────────────────────────────

// GET /feed — get the logged-in user's ranked match feed
// Query params: page, pageSize, stableOnly
// Example: GET /feed?page=1&pageSize=20&stableOnly=false
app.get('/feed', authMiddleware, async (req, res) => {
  try {
    const page       = parseInt(req.query.page)       || 1;
    const pageSize   = parseInt(req.query.pageSize)   || 20;
    const stableOnly = req.query.stableOnly === 'true';

    const feed = await get_feed(req.user.id, page, pageSize, stableOnly);
    res.json(feed);
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})

// POST /swipe — record a like / pass / superlike
// Body: { targetId: 5, action: 'like' }   action: 'like' | 'pass' | 'superlike'
app.post('/swipe', authMiddleware, async (req, res) => {
  try {
    const { targetId, action } = req.body;

    if (!['like', 'pass', 'superlike'].includes(action)) {
      return res.status(400).send("Invalid action. Use: like | pass | superlike");
    }

    await record_interaction(req.user.id, targetId, action);
    res.json({ message: `${action} recorded` });
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})

// GET /matches — get confirmed mutual likes
app.get('/matches', authMiddleware, async (req, res) => {
  try {
    const matches = await get_mutual_likes(req.user.id);
    res.json(matches);
  } catch (err) {
    console.error(err)
    res.status(500).send('Database error')
  }
})

app.get('/getPreference/:id', async (req, res) => {
  try{
    const userPref = await get_preferences(req.params.id);
    res.send(userPref);
  }catch(err){
    res.status(500).send(err.message);
  }
})
app.get('/getSkill/:id', async (req, res) => {
  try{
    const userSkills = await get_MemberSkills(req.params.id);
    res.send(userSkills);
  }catch(err){
    res.status(500).send(err.message);
  }
})

app.get('/getAllMatches', async (req, res) =>{
  try{
    const result = await get_all_mutual_likes();
    res.send(result);
  }catch(err){
    res.status(500).send(err.message);
  }
})

app.get('/getContact/:id', async (req, res) => {
  try {
    const result = await get_Contacts(req.params.id);
    res.send(result);
  } catch(err) { res.status(500).send(err.message); }
});

app.put('/addContact/:id', async (req, res) => {
  try {
    const { preferredContactMethod, contactIdentifier } = req.body;
    const result = await add_Contacts(req.params.id, preferredContactMethod, contactIdentifier);
    res.send('updated successfully');
  } catch(err) { res.status(500).send(err.message); }
});

app.get('/stats', async (req, res) =>{
  try{
    const stats = await get_stats();
    res.json(stats);
  }catch(err){
    res.status(500).send(err.message)
  }
})

// ── NIGHTLY PIPELINE SCHEDULER ────────────────────────────────────────────────
// Runs at 2:00 AM every night automatically
// No API call needed — it fires on its own
cron.schedule('0 2 * * *', async () => {
  console.log('[CRON] Starting nightly matching pipeline...');
  try {
    await run_matching_pipeline(100, 10);
    console.log('[CRON] Matching pipeline completed successfully');
  } catch (err) {
    console.error('[CRON] Matching pipeline failed:', err);
  }
});

/*FOR ONLY TEST CASE will and should be changed after the dev build */
// TEMP: remove this after testing
app.post('/runPipeline', async (req, res) => {
  try {
    await run_matching_pipeline(100, 10);
    res.json({ message: 'Pipeline done' });
  } catch (err) {
    res.status(500).send(err.message);
  }
});
// ── START SERVER ──────────────────────────────────────────────────────────────
export const startServer = (port) => {
  app.listen(port, () => {
    console.log(`listening on port ${port}`)
  })
}
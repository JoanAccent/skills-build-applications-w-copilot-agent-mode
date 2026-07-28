import { Router, Request, Response } from 'express';
import { Activity, LeaderboardEntry, Team, User, Workout } from './models';

const router = Router();
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

const buildCollectionResponse = (resource: string, items: unknown[]) => ({
  resource,
  apiUrl: `${apiBaseUrl}/api/${resource}`,
  items,
});

const buildUserPayload = (user: any) => ({
  id: user._id?.toString?.() || user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  fitnessLevel: user.fitnessLevel,
  streak: user.streak,
});

const buildTeamPayload = (team: any) => ({
  id: team._id?.toString?.() || team.id,
  name: team.name,
  description: team.description,
  focus: team.focus,
  members: (team.members || []).map((member: any) => ({
    id: member._id?.toString?.() || member.id,
    name: member.name || member,
    role: member.role,
  })),
});

const buildActivityPayload = (activity: any) => ({
  id: activity._id?.toString?.() || activity.id,
  type: activity.type,
  durationMinutes: activity.durationMinutes,
  distanceKm: activity.distanceKm,
  calories: activity.calories,
  completedAt: activity.completedAt,
  user: activity.userId
    ? { id: activity.userId._id?.toString?.() || activity.userId, name: activity.userId.name }
    : activity.userId,
});

const buildLeaderboardPayload = (entry: any) => ({
  id: entry._id?.toString?.() || entry.id,
  rank: entry.rank,
  score: entry.score,
  user: entry.userId
    ? { id: entry.userId._id?.toString?.() || entry.userId, name: entry.userId.name }
    : entry.userId,
});

const buildWorkoutPayload = (workout: any) => ({
  id: workout._id?.toString?.() || workout.id,
  title: workout.title,
  description: workout.description,
  difficulty: workout.difficulty,
  durationMinutes: workout.durationMinutes,
  focus: workout.focus,
});

router.get('/api/users', async (_req: Request, res: Response) => {
  const users = await User.find({}).lean();
  res.json(buildCollectionResponse('users', users.map(buildUserPayload)));
});

router.get('/api/users/', async (_req: Request, res: Response) => {
  const users = await User.find({}).lean();
  res.json(buildCollectionResponse('users', users.map(buildUserPayload)));
});

router.post('/api/users', async (req: Request, res: Response) => {
  const user = await User.create(req.body);
  res.status(201).json({
    resource: 'users',
    apiUrl: `${apiBaseUrl}/api/users/`,
    created: buildUserPayload(user),
  });
});

router.get('/api/teams', async (_req: Request, res: Response) => {
  const teams = await Team.find({}).populate('members', 'name role').lean();
  res.json(buildCollectionResponse('teams', teams.map(buildTeamPayload)));
});

router.get('/api/teams/', async (_req: Request, res: Response) => {
  const teams = await Team.find({}).populate('members', 'name role').lean();
  res.json(buildCollectionResponse('teams', teams.map(buildTeamPayload)));
});

router.post('/api/teams', async (req: Request, res: Response) => {
  const team = await Team.create(req.body);
  res.status(201).json({
    resource: 'teams',
    apiUrl: `${apiBaseUrl}/api/teams/`,
    created: buildTeamPayload(team),
  });
});

router.get('/api/activities', async (_req: Request, res: Response) => {
  const activities = await Activity.find({}).populate('userId', 'name').lean();
  res.json(buildCollectionResponse('activities', activities.map(buildActivityPayload)));
});

router.get('/api/activities/', async (_req: Request, res: Response) => {
  const activities = await Activity.find({}).populate('userId', 'name').lean();
  res.json(buildCollectionResponse('activities', activities.map(buildActivityPayload)));
});

router.post('/api/activities', async (req: Request, res: Response) => {
  const activity = await Activity.create(req.body);
  res.status(201).json({
    resource: 'activities',
    apiUrl: `${apiBaseUrl}/api/activities/`,
    created: buildActivityPayload(activity),
  });
});

router.get('/api/leaderboard', async (_req: Request, res: Response) => {
  const entries = await LeaderboardEntry.find({}).populate('userId', 'name').lean();
  res.json(buildCollectionResponse('leaderboard', entries.map(buildLeaderboardPayload)));
});

router.get('/api/leaderboard/', async (_req: Request, res: Response) => {
  const entries = await LeaderboardEntry.find({}).populate('userId', 'name').lean();
  res.json(buildCollectionResponse('leaderboard', entries.map(buildLeaderboardPayload)));
});

router.post('/api/leaderboard', async (req: Request, res: Response) => {
  const entry = await LeaderboardEntry.create(req.body);
  res.status(201).json({
    resource: 'leaderboard',
    apiUrl: `${apiBaseUrl}/api/leaderboard/`,
    created: buildLeaderboardPayload(entry),
  });
});

router.get('/api/workouts', async (_req: Request, res: Response) => {
  const workouts = await Workout.find({}).lean();
  res.json(buildCollectionResponse('workouts', workouts.map(buildWorkoutPayload)));
});

router.get('/api/workouts/', async (_req: Request, res: Response) => {
  const workouts = await Workout.find({}).lean();
  res.json(buildCollectionResponse('workouts', workouts.map(buildWorkoutPayload)));
});

router.post('/api/workouts', async (req: Request, res: Response) => {
  const workout = await Workout.create(req.body);
  res.status(201).json({
    resource: 'workouts',
    apiUrl: `${apiBaseUrl}/api/workouts/`,
    created: buildWorkoutPayload(workout),
  });
});

export default router;

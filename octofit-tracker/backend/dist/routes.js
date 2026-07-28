"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const models_1 = require("./models");
const router = (0, express_1.Router)();
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
const buildCollectionResponse = (resource, items) => ({
    resource,
    apiUrl: `${apiBaseUrl}/api/${resource}`,
    items,
});
const buildUserPayload = (user) => ({
    id: user._id?.toString?.() || user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    fitnessLevel: user.fitnessLevel,
    streak: user.streak,
});
const buildTeamPayload = (team) => ({
    id: team._id?.toString?.() || team.id,
    name: team.name,
    description: team.description,
    focus: team.focus,
    members: (team.members || []).map((member) => ({
        id: member._id?.toString?.() || member.id,
        name: member.name || member,
        role: member.role,
    })),
});
const buildActivityPayload = (activity) => ({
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
const buildLeaderboardPayload = (entry) => ({
    id: entry._id?.toString?.() || entry.id,
    rank: entry.rank,
    score: entry.score,
    user: entry.userId
        ? { id: entry.userId._id?.toString?.() || entry.userId, name: entry.userId.name }
        : entry.userId,
});
const buildWorkoutPayload = (workout) => ({
    id: workout._id?.toString?.() || workout.id,
    title: workout.title,
    description: workout.description,
    difficulty: workout.difficulty,
    durationMinutes: workout.durationMinutes,
    focus: workout.focus,
});
router.get('/api/users', async (_req, res) => {
    const users = await models_1.User.find({}).lean();
    res.json(buildCollectionResponse('users', users.map(buildUserPayload)));
});
router.get('/api/users/', async (_req, res) => {
    const users = await models_1.User.find({}).lean();
    res.json(buildCollectionResponse('users', users.map(buildUserPayload)));
});
router.post('/api/users', async (req, res) => {
    const user = await models_1.User.create(req.body);
    res.status(201).json({
        resource: 'users',
        apiUrl: `${apiBaseUrl}/api/users/`,
        created: buildUserPayload(user),
    });
});
router.get('/api/teams', async (_req, res) => {
    const teams = await models_1.Team.find({}).populate('members', 'name role').lean();
    res.json(buildCollectionResponse('teams', teams.map(buildTeamPayload)));
});
router.get('/api/teams/', async (_req, res) => {
    const teams = await models_1.Team.find({}).populate('members', 'name role').lean();
    res.json(buildCollectionResponse('teams', teams.map(buildTeamPayload)));
});
router.post('/api/teams', async (req, res) => {
    const team = await models_1.Team.create(req.body);
    res.status(201).json({
        resource: 'teams',
        apiUrl: `${apiBaseUrl}/api/teams/`,
        created: buildTeamPayload(team),
    });
});
router.get('/api/activities', async (_req, res) => {
    const activities = await models_1.Activity.find({}).populate('userId', 'name').lean();
    res.json(buildCollectionResponse('activities', activities.map(buildActivityPayload)));
});
router.get('/api/activities/', async (_req, res) => {
    const activities = await models_1.Activity.find({}).populate('userId', 'name').lean();
    res.json(buildCollectionResponse('activities', activities.map(buildActivityPayload)));
});
router.post('/api/activities', async (req, res) => {
    const activity = await models_1.Activity.create(req.body);
    res.status(201).json({
        resource: 'activities',
        apiUrl: `${apiBaseUrl}/api/activities/`,
        created: buildActivityPayload(activity),
    });
});
router.get('/api/leaderboard', async (_req, res) => {
    const entries = await models_1.LeaderboardEntry.find({}).populate('userId', 'name').lean();
    res.json(buildCollectionResponse('leaderboard', entries.map(buildLeaderboardPayload)));
});
router.get('/api/leaderboard/', async (_req, res) => {
    const entries = await models_1.LeaderboardEntry.find({}).populate('userId', 'name').lean();
    res.json(buildCollectionResponse('leaderboard', entries.map(buildLeaderboardPayload)));
});
router.post('/api/leaderboard', async (req, res) => {
    const entry = await models_1.LeaderboardEntry.create(req.body);
    res.status(201).json({
        resource: 'leaderboard',
        apiUrl: `${apiBaseUrl}/api/leaderboard/`,
        created: buildLeaderboardPayload(entry),
    });
});
router.get('/api/workouts', async (_req, res) => {
    const workouts = await models_1.Workout.find({}).lean();
    res.json(buildCollectionResponse('workouts', workouts.map(buildWorkoutPayload)));
});
router.get('/api/workouts/', async (_req, res) => {
    const workouts = await models_1.Workout.find({}).lean();
    res.json(buildCollectionResponse('workouts', workouts.map(buildWorkoutPayload)));
});
router.post('/api/workouts', async (req, res) => {
    const workout = await models_1.Workout.create(req.body);
    res.status(201).json({
        resource: 'workouts',
        apiUrl: `${apiBaseUrl}/api/workouts/`,
        created: buildWorkoutPayload(workout),
    });
});
exports.default = router;

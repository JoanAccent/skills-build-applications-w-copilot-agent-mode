import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        name: 'Alex Morgan',
        email: 'alex@example.com',
        role: 'admin',
        fitnessLevel: 'advanced',
        streak: 18,
      },
      {
        name: 'Sam Lee',
        email: 'sam@example.com',
        role: 'member',
        fitnessLevel: 'intermediate',
        streak: 12,
      },
      {
        name: 'Priya Shah',
        email: 'priya@example.com',
        role: 'member',
        fitnessLevel: 'beginner',
        streak: 7,
      },
    ]);

    const teams = await Team.insertMany([
      {
        name: 'Pulse Squad',
        description: 'A fast-paced team focused on cardio and endurance.',
        members: [users[0]._id, users[1]._id],
        focus: 'endurance',
      },
      {
        name: 'Strength Collective',
        description: 'A strength-first crew building power and consistency.',
        members: [users[2]._id],
        focus: 'strength',
      },
    ]);

    await Activity.insertMany([
      {
        userId: users[0]._id,
        type: 'run',
        durationMinutes: 35,
        distanceKm: 6.2,
        calories: 420,
      },
      {
        userId: users[1]._id,
        type: 'strength',
        durationMinutes: 45,
        calories: 310,
      },
      {
        userId: users[2]._id,
        type: 'yoga',
        durationMinutes: 25,
        calories: 180,
      },
    ]);

    await LeaderboardEntry.insertMany([
      { userId: users[0]._id, score: 980, rank: 1 },
      { userId: users[1]._id, score: 910, rank: 2 },
      { userId: users[2]._id, score: 840, rank: 3 },
    ]);

    await Workout.insertMany([
      {
        title: 'HIIT Circuit',
        description: 'A short interval-based workout to boost cardiovascular fitness.',
        difficulty: 'intermediate',
        durationMinutes: 30,
        focus: 'cardio',
      },
      {
        title: 'Mobility Flow',
        description: 'A gentle mobility routine for recovery and flexibility.',
        difficulty: 'beginner',
        durationMinutes: 20,
        focus: 'mobility',
      },
    ]);

    console.log('Database seeding complete');
    console.log(`Seeded ${users.length} users, ${teams.length} teams, and workout + activity records.`);
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

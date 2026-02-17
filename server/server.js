const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registrations');
const Event = require('./models/Event');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const sampleEvents = [
  { name: 'Tech Conference 2026', organizer: 'TechCorp', location: 'New York', datetime: new Date(Date.now() + 2*24*60*60*1000), description: 'Annual tech conference featuring latest innovations', capacity: 500, category: 'Tech' },
  { name: 'Jazz Night Live', organizer: 'Live Events', location: 'San Francisco', datetime: new Date(Date.now() + 4*24*60*60*1000), description: 'Experience live jazz performances', capacity: 200, category: 'Music' },
  { name: 'Business Leaders Summit', organizer: 'Corporate Hub', location: 'Chicago', datetime: new Date(Date.now() + 5*24*60*60*1000), description: 'Network with industry leaders', capacity: 300, category: 'Business' },
  { name: 'Sports Championship', organizer: 'Sports Arena', location: 'Austin', datetime: new Date(Date.now() + 7*24*60*60*1000), description: 'Thrilling sports competition', capacity: 1000, category: 'Sports' },
  { name: 'Wellness Retreat', organizer: 'Health First', location: 'Online', datetime: new Date(Date.now() + 3*24*60*60*1000), description: 'Yoga and wellness workshop', capacity: 100, category: 'Health' },
  { name: 'Web Development Workshop', organizer: 'Code Academy', location: 'Los Angeles', datetime: new Date(Date.now() + 6*24*60*60*1000), description: 'Learn modern web development', capacity: 50, category: 'Education' },
  { name: 'Classical Music Concert', organizer: 'Symphony Hall', location: 'New York', datetime: new Date(Date.now() + 8*24*60*60*1000), description: 'Enjoy classical masterpieces', capacity: 800, category: 'Music' },
  { name: 'AI & Machine Learning Expo', organizer: 'Tech Innovations', location: 'San Francisco', datetime: new Date(Date.now() + 9*24*60*60*1000), description: 'Explore AI advancements', capacity: 400, category: 'Tech' },
  { name: 'Marketing Strategy Workshop', organizer: 'Business Institute', location: 'Chicago', datetime: new Date(Date.now() + 10*24*60*60*1000), description: 'Master modern marketing techniques', capacity: 150, category: 'Business' },
  { name: 'Marathon 2026', organizer: 'Fitness Club', location: 'Austin', datetime: new Date(Date.now() + 12*24*60*60*1000), description: 'Grand city marathon event', capacity: 5000, category: 'Sports' },
  { name: 'Data Science Bootcamp', organizer: 'Tech Academy', location: 'New York', datetime: new Date(Date.now() + 11*24*60*60*1000), description: 'Intensive data science training', capacity: 75, category: 'Education' },
  { name: 'Investment Seminar', organizer: 'Finance Group', location: 'Online', datetime: new Date(Date.now() + 13*24*60*60*1000), description: 'Learn investment strategies', capacity: 200, category: 'Business' },
  { name: 'Fitness Expo', organizer: 'Wellness Co', location: 'Los Angeles', datetime: new Date(Date.now() + 14*24*60*60*1000), description: 'Discover fitness trends', capacity: 300, category: 'Health' },
  { name: 'Rock Festival 2026', organizer: 'Music Productions', location: 'Austin', datetime: new Date(Date.now() + 15*24*60*60*1000), description: 'Multi-day rock music festival', capacity: 10000, category: 'Music' },
  { name: 'Cloud Computing seminar', organizer: 'Cloud Services', location: 'San Francisco', datetime: new Date(Date.now() + 16*24*60*60*1000), description: 'Master cloud technologies', capacity: 250, category: 'Tech' }
];

const seedDatabase = async () => {
  try {
    const eventCount = await Event.countDocuments();
    if (eventCount === 0) {
      await Event.insertMany(sampleEvents);
      console.log('Database seeded with 15 sample events');
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};

const connectDB = async () => {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('MongoDB connected (external)')
    } else {
      const { MongoMemoryServer } = require('mongodb-memory-server')
      const mongod = await MongoMemoryServer.create()
      const uri = mongod.getUri()
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
      console.log('MongoDB connected (in-memory)')
    }
    await seedDatabase();
  } catch (err) {
    console.error('MongoDB connection error:', err)
  }
}

connectDB()

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

app.get('/', (req, res) => res.send('Bellcorp Events API'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

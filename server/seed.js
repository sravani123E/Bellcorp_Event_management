const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');

dotenv.config();

const sampleEvents = [];
const categories = ['Tech', 'Music', 'Business', 'Sports', 'Health', 'Education'];
const locations = ['New York', 'San Francisco', 'Chicago', 'Austin', 'Online', 'Los Angeles'];

for (let i = 1; i <= 20; i++) {
  sampleEvents.push({
    name: `Sample Event ${i}`,
    organizer: `Organizer ${Math.ceil(i/2)}`,
    location: locations[i % locations.length],
    datetime: new Date(Date.now() + (i * 24 * 60 * 60 * 1000)),
    description: `This is a description for sample event ${i}`,
    capacity: 10 + (i % 5) * 10,
    category: categories[i % categories.length]
  });
}

const run = async () => {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('Connected to MongoDB (external)');
    } else {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('Connected to MongoDB (in-memory)');
    }
    await Event.deleteMany({});
    await Event.insertMany(sampleEvents);
    console.log('Seeded events');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();

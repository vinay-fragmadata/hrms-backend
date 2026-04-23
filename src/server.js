require('dotenv').config();

const app = require('./app');
const { connectDatabase } = require('./config/database');
const { seedEmployeesIfEmpty } = require('./seed/employee.seed');

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await connectDatabase();
    if (process.env.NODE_ENV !== 'test') {
      console.log('MongoDB connected');
      try {
        const seedResult = await seedEmployeesIfEmpty();
        if (seedResult.seeded) {
          console.log(`Seeded ${seedResult.count} sample employees`);
        }
      } catch (seedErr) {
        console.error('Employee seed skipped:', seedErr.message);
      }
    }

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();

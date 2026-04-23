require('dotenv').config();

const app = require('./app');
const { connectDatabase } = require('./config/database');

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await connectDatabase();
    if (process.env.NODE_ENV !== 'test') {
      console.log('MongoDB connected');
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

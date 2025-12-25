const mongoose = require("mongoose");
const app = require("./app");
const seed = require("./seed");

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is not set');
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set');
  process.exit(1);
}

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: process.env.DB_NAME || undefined });
    await seed();
    app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();

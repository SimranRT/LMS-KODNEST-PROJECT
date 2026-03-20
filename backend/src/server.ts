import app from './app';
import { initDB } from './config/db';
import { env } from './config/env';

async function startServer() {
  await initDB();

  app.listen(env.PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
  });
}

startServer();

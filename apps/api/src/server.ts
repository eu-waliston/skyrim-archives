import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./database/connect.js";

async function bootstrap() {
  try {
    await connectDatabase();
  } catch (error) {
    console.warn("MongoDB indisponível. A API iniciará, mas dados persistidos não estarão disponíveis.", error);
  }

  app.listen(env.PORT, () => {
    console.info(`SKYRIM ARCHIVES API em http://localhost:${env.PORT}`);
  });
}

void bootstrap();

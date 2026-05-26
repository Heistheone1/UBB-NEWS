import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Vite as middleware integration will be handled in a later step
  await app.listen(3000);
}
bootstrap();

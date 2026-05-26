import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./src/server/app.module";
import { createServer as createViteServer } from "vite";
import express from "express";
import path from "path";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});
  
  const expressApp = app.getHttpAdapter().getInstance();

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    expressApp.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    expressApp.use(express.static(distPath));
    expressApp.get('*', (req: any, res: any) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  await app.listen(3000, "0.0.0.0");
}
bootstrap();

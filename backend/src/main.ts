import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors() // 👈 добавляем эту строку
  app.setGlobalPrefix('api')
  await app.listen(3000)
}
bootstrap()
import { Body, Controller, Get, Post } from '@nestjs/common'

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Post('subscriptions')
  createSubscription(@Body() body: any) {
    console.log('Получено от фронта:', body);
    return { message: 'Подписка получена!', data: body };
  }
}
import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { AppService } from './app.service'


@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {} 
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Post('subscriptions')
  createSubscription(@Body() body: any) {
    console.log('Получено от фронта:', body);
    return { message: 'Подписка получена!', data: body };
  }

  @Delete('subscriptions/:id')  // ✅ правильно
  deleteSubscription(@Param("id") id: string){
    return this.appService.deleteSubscription(parseInt(id));
  }
}
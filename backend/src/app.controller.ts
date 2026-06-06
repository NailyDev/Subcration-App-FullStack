import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { AppService } from './app.service'

class Subscription {

        id: number
        platform: string
        price: number
        period: number
        date: number
        daysLeft: number

}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {} 

  Subscr:Subscription[] = []
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Post('subscriptions')
  createSubscription(@Body() body: any) {
    console.log('Получено от фронта:', body);
    return { message: 'Подписка получена!', data: body };
  }

  @Delete('subscriptions/:id')
  deleteSubscription(@Param("id") id: string){
    return this.appService.deleteSubscription(parseInt(id));
  }

  @Get('dateCalculateSubscription/:id')
  CalculateSubscription(@Param("id") id: string){
    const subscription = this.Subscr.find(s => s.id == parseInt(id))
    if (subscription) {
      const daysLeft = Date.now() - subscription.period;
      subscription.daysLeft = daysLeft; // сохраняем в объект
      return daysLeft;
    }
    return { error: 'Подписка не найдена' };
  }
}
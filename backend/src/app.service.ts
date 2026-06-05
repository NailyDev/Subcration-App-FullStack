import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  createSubscriptions(data: {platform: string, price: number}){
    console.log("Получено с фронта", data.platform, data.price)
    return {message: `Подписка ${data.platform} создана`}

  }
}

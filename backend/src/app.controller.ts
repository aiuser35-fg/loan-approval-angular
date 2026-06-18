import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * Returns a greeting message from the app service.
   * @returns string greeting message
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

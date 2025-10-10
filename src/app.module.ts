import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfg } from './config/database/database.config';

@Module({
  imports: [
    databaseConfg
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrganizationModule } from './modules/organization/organization.module';
import { PrismaModule } from 'prisma/prisma.module';

@Module({
  imports: [OrganizationModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

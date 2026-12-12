import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UserModule } from './user/user.module.js';
import { PostModule } from './post/post.module.js';

@Module({
  imports: [
    PrismaModule,  // 全局 Prisma（只注册一次）
    UserModule,    // 用户模块
    PostModule,    // 文章模块
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { AuthModule } from './auth/Auth.module';
import { FirebaseModule } from './firebase/Firebase.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    FirebaseModule, 
    AuthModule
  ]
})
export class AppModule {}

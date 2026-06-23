import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import * as dotenv from 'dotenv'

dotenv.config();

@Module({
  imports: [
    UsersModule, 
    PassportModule,
    JwtModule.register({
    secret: process.env.JWT_TOKEN,
    signOptions: { expiresIn: '1d'}
  })],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {}

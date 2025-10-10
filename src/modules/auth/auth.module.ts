import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../users/users.entity";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        JwtModule.register({
            secret: process.env.ACCESS_TOKEN,
            signOptions: {expiresIn: '1h'}
        })
    ],
    providers: [AuthService],
    exports: [AuthService]
})
export class AuthModule{}
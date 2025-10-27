import { Body, Controller, Post, Res } from "@nestjs/common";
import { RegisterDto } from "./dto/register.dto";
import { AuthService } from "./auth.service";
import { type Response } from "express";
import { LoginDto } from "./dto/login.dto";

@Controller("auth") 
export class AuthController {

    constructor(private readonly authService: AuthService){}

    @Post("/register")
    register(@Body() registerDto: RegisterDto, @Res() res: Response){
        return this.authService.register(registerDto, res);
    }

    @Post("/login")
    login(@Body() loginDto: LoginDto, @Res() res: Response){
        return this.authService.login(loginDto, res)
    }
}
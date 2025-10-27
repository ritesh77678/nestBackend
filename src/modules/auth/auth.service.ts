import { InjectRepository } from "@nestjs/typeorm";
import { RegisterDto } from "./dto/register.dto";
import { User } from "../users/users.entity";
import { Repository } from "typeorm";
import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import bcrypt from 'bcrypt'
import { Response } from "express";
import ApiResponse from "src/utils/apiReponse";
import _ from 'lodash'
import { LoginDto } from "./dto/login.dto";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private readonly jwtService: JwtService
    ){}

    async register(user: RegisterDto, res: Response){

        const existingUserWithEmail = await this.userRepo.findOne({where: {email: user.email}})
        if (existingUserWithEmail) throw new ConflictException("User already exist with the provided email")

        const existingUserWithUsername  = await this.userRepo.findOne({where : {username: user.username}})
        if (existingUserWithUsername) throw new ConflictException("User already exist the provided username")

        const password = await bcrypt.hash(user.password, 5)
        const newUser = await this.userRepo.create({
            ...user,
            password
        })

        const safeUser = _.omit(newUser, ["password"])

        return res.status(201).json(new ApiResponse(201, safeUser, "User registered successfully"))        
    }

    async login(userDto: LoginDto, res: Response){
        
        const user = await this.userRepo.findOne({where: {email: userDto.email}})
        if(!user) throw new NotFoundException("User does not exist with the provided email")

        const isPasswordCorrect = await bcrypt.compare(userDto.password, user.password)
        if(!isPasswordCorrect) throw new UnauthorizedException("Invalid Password")

        const accessToken = this.jwtService.sign(
            {id: user.id, username: user.username},
            {
                secret: process.env.ACCESS_SECRET,
                expiresIn: '15m'
            }
        )
        const refreshToken = this.jwtService.sign(
            {id: user.id},
            {
                secret: process.env.REFRESH_SECRET,
                expiresIn: '10d'
            }
        )
        
        const safeUser = _.omit(user, ["password"])

        return res
                .cookie("accessToken", accessToken)
                .cookie("refreshToken", refreshToken)
                .status(200)
                .json(new ApiResponse(200, safeUser, "User logged in successfully"))

    }
}


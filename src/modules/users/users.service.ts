import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./users.entity";
import { Injectable, UseGuards } from "@nestjs/common";
import { Repository } from "typeorm";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";

@Injectable()
export class UserService {
    
    constructor(@InjectRepository(User) private readonly userRepo: Repository<User>){}
    
    @UseGuards(JwtAuthGuard)
    find(){
        
    }
}
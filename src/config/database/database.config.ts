import { DynamicModule } from '@nestjs/common'
import {TypeOrmModule} from '@nestjs/typeorm'
import { Comment } from 'src/modules/comments/comments.entity'
import { Like } from 'src/modules/likes/likes.entity'
import { Post } from 'src/modules/posts/posts.entity'
import { User } from 'src/modules/users/users.entity'

export const databaseConfg: DynamicModule = TypeOrmModule.forRoot({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "ritesh7767",
    password: "ritesh7767",
    database: "socialdb",
    entities: [User, Post, Comment, Like],
    synchronize: true
})
import { Entity, ManyToOne, Unique } from "typeorm";
import { Post } from "../posts/posts.entity";
import { User } from "../users/users.entity";
import { Base } from "src/common/entities/base.entity";

@Entity("likes")
@Unique(["user", "post"])
export class Like extends Base {

    @ManyToOne(() => User, user => user.likes)
    user: User

    @ManyToOne(() => Post, post => post.likes)
    post: Post
}
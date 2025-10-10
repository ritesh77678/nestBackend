import { Column, Entity, ManyToOne } from "typeorm"
import { Post } from "../posts/posts.entity"
import { User } from "../users/users.entity"
import { Base } from "src/common/entities/base.entity"

@Entity("comments")
export class Comment extends Base {

    @Column({
        type: "varchar",
        nullable: false
    })
    comment: string

    @ManyToOne(() => User, user => user.comments)
    user: User

    @ManyToOne(() => Post, post => post.comments)
    post: Post
}
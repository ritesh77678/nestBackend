import { Base } from "src/common/entities/base.entity"
import { Column, Entity, OneToMany } from "typeorm"
import { Post } from "../posts/posts.entity"
import { Like } from "../likes/likes.entity"
import { Comment } from "../comments/comments.entity"

@Entity("users")
export class User extends Base {

    @Column({
        type: "varchar",
        unique: true,
        nullable: false
    })
    username: string

    @Column({
        type: "varchar",
        unique: true,
        nullable: false
    })
    email: string

    @Column({
        type: "varchar",
        nullable: false,
        select: false
    })
    password: string

    @OneToMany(() => Post, post => post.user)
    posts: Post[]

    @OneToMany(() => Comment, comment => comment.user)
    comments: Comment[]

    @OneToMany(() => Like, like => like.user)
    likes: Like[]
}
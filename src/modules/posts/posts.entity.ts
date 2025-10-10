import { Column, Entity, ManyToOne, OneToMany } from "typeorm"
import { User } from "../users/users.entity"
import { Base } from "src/common/entities/base.entity"
import { Comment } from "../comments/comments.entity"
import { Like } from "../likes/likes.entity"

@Entity("posts")
export class Post extends Base {

    @Column({
        type: "varchar",
        nullable: false,
    })
    title: string

    @Column({
        type: "varchar",
    })
    subtitle: string

    @Column({
        type: "varchar",
        nullable: false
    })
    content: string

    @ManyToOne(() => User, user => user.posts)
    user: User

    @OneToMany(() => Comment, comment => comment.post)
    comments: Comment[]

    @OneToMany(() => Like, like => like.post)
    likes: Like[]
}
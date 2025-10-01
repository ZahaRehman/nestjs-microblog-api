import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Profile } from "src/profile/profile.entity";
import { Tweet } from "src/tweet/tweet.entity";
@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

  
    @Column(
        {type: 'varchar',
        length: 24,
        nullable: true,
        unique: true,
    }
    )
    username: string;
    
    @Column(
        {type: 'varchar',
        length: 100,
        nullable: false,
        unique: true,
    }
    )
    email: string;

    @OneToOne(() => Profile, (profile) => profile.user, {
        cascade: true,
      })
      profile?: Profile;

    @OneToMany(() => Tweet, tweet => tweet.user)
    tweets: Tweet[];
    
    @Column(
        {type: 'varchar',
        length: 100,
        nullable: false,
    })
    password: string;


    @CreateDateColumn()
    createAt: Date; 

    @UpdateDateColumn()
    updateAt: Date;

    @DeleteDateColumn()
    deleteAt: Date;
}
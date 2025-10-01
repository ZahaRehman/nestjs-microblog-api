import { User } from "src/users/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from "typeorm";

@Entity()
export class Profile {
    @PrimaryGeneratedColumn()
    id: number;

    @Column(
        {type: 'varchar',
        length: 100,
        nullable: true,
    }
    )
    firstName: string;
    
    @Column(
        {type: 'varchar',
        length: 100,
        nullable: true,
    }
    )
    lastName: string;


    @OneToOne(() => User, user => user.profile)
    @JoinColumn()
    user: User;

    @Column(
        {type: 'varchar',
        length: 10,
        nullable: true,
    }
    )
    gender: string;

    @Column(
        {type: 'timestamp',
        nullable: true,
    }
    )
    dateOfBirth: Date;

    @Column(
        {type: 'text',
        nullable: true,
    }
    )
    bio: string;

 
    @Column(
        {type: 'text',
        nullable: true,
    }
    )
    profilePicture: string;

}
import {  Entity,  PrimaryGeneratedColumn,  Column,  CreateDateColumn,  ManyToOne,  Index,} from 'typeorm';
import { User } from './user.entity';

export enum OTP_TYPE {
  EMAIL_VERIFICATION = 'email_verification',
  RESEND = 'resend',
  PASSWORD_RESET = 'password_reset',
}

@Entity('otps')
export class Otp {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 6 })
  otp!: string;

  @Column({
    type: 'enum',
    enum: OTP_TYPE,
    default: OTP_TYPE.EMAIL_VERIFICATION,
  })
  type!: OTP_TYPE;

  @Column({ type: 'timestamp' })
  expires_at!: Date;

  @Column({ default: false })
  is_used!: boolean;

  @Index()
  @ManyToOne(() => User, {
    onDelete: 'CASCADE',
  })
  user!: User;

  @CreateDateColumn()
  created_at!: Date;
}

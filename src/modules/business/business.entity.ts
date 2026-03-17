import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { User } from "../user/user.entity";
import { QRCode } from "../qr/qr.entity";

@Entity("businesses")
export class Business {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  userId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", length: 255 })
  city!: string;

  @Column({ type: "varchar", length: 255 })
  category!: string;

  @Column({ type: "text" })
  googleReviewUrl!: string;

  @Column({ type: "text", nullable: true })
  specialties!: string;

  @Column({ type: "varchar", length: 50, default: "English" })
  aiLanguage!: string;

  @Column({ type: "varchar", length: 50, default: "friendly" })
  aiTone!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.businesses, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;

  @OneToMany(() => QRCode, (qr) => qr.business)
  qrCodes!: QRCode[];
}

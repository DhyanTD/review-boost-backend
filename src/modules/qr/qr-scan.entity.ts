import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { QRCode } from "./qr.entity";

@Entity("qr_scans")
export class QRScan {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "uuid" })
  qrId!: string;

  @Column({ type: "int" })
  rating!: number;

  @Column({ type: "boolean", default: false })
  reviewGenerated!: boolean;

  @Column({ type: "varchar", length: 45, nullable: true })
  ipAddress!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => QRCode, (qr) => qr.scans, { onDelete: "CASCADE" })
  @JoinColumn({ name: "qrId" })
  qrCode!: QRCode;
}

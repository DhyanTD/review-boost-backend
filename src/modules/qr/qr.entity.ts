import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Business } from "../business/business.entity";
import { QRScan } from "./qr-scan.entity";

@Entity("qr_codes")
export class QRCode {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  businessId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "text", nullable: true })
  description!: string;

  @Column({ type: "varchar", length: 20, unique: true })
  slug!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => Business, (business) => business.qrCodes, { onDelete: "CASCADE" })
  @JoinColumn({ name: "businessId" })
  business!: Business;

  @OneToMany(() => QRScan, (scan) => scan.qrCode)
  scans!: QRScan[];
}

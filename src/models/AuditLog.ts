import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  action: string;

  @Column({ length: 255 })
  userId: string;

  @Column('text')
  details: string;

  @Column('timestamp')
  createdAt: Date;
}
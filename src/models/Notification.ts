import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  type: string;

  @Column('text')
  message: string;

  @Column('timestamp')
  createdAt: Date;

  @Column('boolean')
  isRead: boolean;
}
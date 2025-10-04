import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity("weeks")
export default class Week {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: "date",
    unique: true,
    name: "start_date",
  })
  startDate: string;

  @Column({
    type: "date",
    name: "end_date",
  })
  endDate: string;

  @Column({
    type: "boolean",
    default: false,
    name: "is_published",
  })
  isPublished: boolean;

  @Column({
    type: "timestamp",
    nullable: true,
    name: "published_at",
  })
  publishedAt: Date | null;

  @CreateDateColumn({
    name: "created_at",
  })
  createdAt: Date;
}

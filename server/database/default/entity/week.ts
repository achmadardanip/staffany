import { EntitySchema } from "typeorm";

export interface Week {
  id: string;
  startDate: string;
  endDate: string;
  isPublished: boolean;
  publishedAt: Date | null;
  createdAt: Date;
}

export const WeekEntity = new EntitySchema<Week>({
  name: "Week",
  tableName: "weeks",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    startDate: {
      type: "date",
      name: "start_date",
      unique: true,
    },
    endDate: {
      type: "date",
      name: "end_date",
    },
    isPublished: {
      type: "boolean",
      default: false,
      name: "is_published",
    },
    publishedAt: {
      type: "timestamp",
      nullable: true,
      name: "published_at",
    },
    createdAt: {
      type: "timestamp",
      name: "created_at",
      createDate: true,
    },
  },
});

export default WeekEntity;

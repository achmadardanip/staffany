import { EntitySchema } from "typeorm";
import { BaseTimestamp } from "./baseTimestamp";

export interface Week extends BaseTimestamp {
  id: string;
  startDate: string;
  endDate: string;
  isPublished: boolean;
  publishedAt: Date | null;
}

const WeekEntity = new EntitySchema<Week>({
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
    },
    endDate: {
      type: "date",
      name: "end_date",
    },
    isPublished: {
      type: "boolean",
      name: "is_published",
      default: false,
    },
    publishedAt: {
      type: "timestamp",
      name: "published_at",
      nullable: true,
    },
    createdAt: {
      type: "timestamp",
      name: "created_at",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      name: "updated_at",
      updateDate: true,
    },
  },
});

export default WeekEntity;

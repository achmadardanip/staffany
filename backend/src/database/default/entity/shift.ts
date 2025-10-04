import { EntitySchema } from "typeorm";
import { BaseTimestamp } from "./baseTimestamp";

export interface Shift extends BaseTimestamp {
  id: string;
  name: string;
  date: string;
  startTime: string;
  endTime: string;
}

const ShiftEntity = new EntitySchema<Shift>({
  name: "Shift",
  tableName: "shifts",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    name: {
      type: String,
    },
    date: {
      type: "date",
    },
    startTime: {
      type: "time",
      name: "start_time",
    },
    endTime: {
      type: "time",
      name: "end_time",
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

export default ShiftEntity;

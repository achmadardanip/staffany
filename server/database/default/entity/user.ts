import { EntitySchema } from "typeorm";

export interface User {
  id: string;
  username: string;
  password: string;
}

export const UserEntity = new EntitySchema<User>({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    username: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
    },
  },
});

export default UserEntity;

import {
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export abstract class BaseTimestamp {
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

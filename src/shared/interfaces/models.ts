import { TypeOf } from '@osd/config-schema';

import { CreateTaskSchema, UpdateTaskSchema } from '../schemas';

export type BaseModel = {
	id?: string;
  created_at: Date;
  updated_at: Date;
}

export enum TaskStatus {
  Completed = "completed",
  Pending = "pending",
}

export type Task = BaseModel & {
	title: string;
  status: TaskStatus;
}

export type TaskSource = {
  _id: string;
  _source: Task;
}


export type UpdateTaskBody = TypeOf<typeof UpdateTaskSchema>;
export type CreateTaskBody = TypeOf<typeof CreateTaskSchema>;
import { schema } from '@osd/config-schema';


export const CreateTaskSchema = schema.object({
  title: schema.string(),
  status: schema.string(),
});

export const UpdateTaskSchema = schema.object({
  title: schema.string(),
  status: schema.maybe(schema.string()),
});
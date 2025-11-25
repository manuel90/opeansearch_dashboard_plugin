import {
  IRouter,
  RequestHandlerContext, 
  OpenSearchDashboardsRequest, 
  OpenSearchDashboardsResponseFactory,
} from "../../../../src/core/server";

import { schema } from '@osd/config-schema';

import myTaskService from "../services/TaskService";

import { CreateTaskSchema, UpdateTaskSchema } from "../../shared/schemas";

import { CreateTaskBody } from "../../shared/interfaces/models";




export function defineRoutes(router: IRouter) {

  /** GET ALL */
  router.get(
    {
      path: "/api/tasks",
      validate: false,
    },
    async (context: RequestHandlerContext, request: OpenSearchDashboardsRequest, response: OpenSearchDashboardsResponseFactory) => {
      
      const result = await myTaskService.all(context);

      return response.ok({
        body: result,
      });
    }
  );


  /* CREATE TASK */
  router.post(
    {
      path: '/api/tasks',
      validate: {
        body: CreateTaskSchema,
      },
    },
    async (context: RequestHandlerContext, request: OpenSearchDashboardsRequest<CreateTaskBody>, response: OpenSearchDashboardsResponseFactory) => {
      
      const result = await myTaskService.create(context, request.body.title, request.body.status);
      
      return response.ok({ body: result });
    }
  );

  /* READ TASK */
  router.get(
    {
      path: '/api/tasks/{id}',
      validate: {
        params: schema.object({ id: schema.string() }),
      },
    },
    async (context: RequestHandlerContext, request: OpenSearchDashboardsRequest, response: OpenSearchDashboardsResponseFactory) => {
      
      const result = await myTaskService.get(context, request.params.id);

      return response.ok({ body: result });
    }
  );

  /* UPDATE TASK */
  router.put(
    {
      path: '/api/tasks/{id}',
      validate: {
        params: schema.object({ id: schema.string() }),
        body: UpdateTaskSchema,
      },
    },
    async (context: RequestHandlerContext, request: OpenSearchDashboardsRequest, response: OpenSearchDashboardsResponseFactory) => {
      
      const result = await myTaskService.update(context, request.params.id, request.body);

      return response.ok({ body: result });
    }
  );

  /* DELETE TASK */
  router.delete(
    {
      path: '/api/tasks/{id}',
      validate: {
        params: schema.object({ id: schema.string() }),
      },
    },
    async (context: RequestHandlerContext, request: OpenSearchDashboardsRequest, response: OpenSearchDashboardsResponseFactory) => {
      
      const result = await myTaskService.delete(context, request.params.id);

      return response.ok({ body: result });
    }
  );
}

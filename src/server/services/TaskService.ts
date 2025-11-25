import {
  RequestHandlerContext, 
} from "../../../../src/core/server";

const INDEX_PATTERN = "my-index-tasks";

import { TaskSource, UpdateTaskBody } from "../../shared/interfaces/models";

class TaskService {

  /**
   * 
   * @param context 
   */
  async _createIndex(context: RequestHandlerContext) {
    const existsIndex = await context.core.opensearch.client.asCurrentUser.indices.exists({
      index: INDEX_PATTERN,
    });
      

    if (!existsIndex.body) {
      await context.core.opensearch.client.asCurrentUser.indices.create({
        index: INDEX_PATTERN,
      });
    }
  }

  /**
   * Returns a promise that creates a document in the specified index.
   * @param context RequestHandlerContext
   * @param title
   * @param status
   * @returns
   */
  async create(context: RequestHandlerContext, title: string, status: string) {
    
    try {
      this._createIndex(context);

      const client = context.core.opensearch.client.asCurrentUser;
      const createTask = {
        title,
        status,
        created_at: new Date(),
        updated_at: new Date(),
      };
      const result = await client.index({
        index: INDEX_PATTERN,
        body: createTask,
      });
      return { id: result.body._id, ...createTask };
    } catch (error) {
      return false;
    }
  }

  /**
   * Return a task.
   * @param context 
   * @param id 
   * @returns 
   */
  async get(context: RequestHandlerContext, id: string) {
    try {

      this._createIndex(context);

      const client = context.core.opensearch.client.asCurrentUser;
      
      const result = await client.get({
        index: INDEX_PATTERN,
        id,
      });
      return result;
    } catch (error) {
      return false;
    }
  }

  /**
   * Returns a promise that retrieves all documents from the specified index.
   * @param context RequestHandlerContext
   * @param id
   * @param title
   * @param status
   * @returns
   */
  async all(context: RequestHandlerContext) {
    try {
      
      this._createIndex(context);

      const result = await context.core.opensearch.client.asCurrentUser.search({
        index: INDEX_PATTERN,
        filter_path: 'hits.total,hits.hits._source,hits.hits._id',
      });
      return {
        items: result.body.hits.hits.map((hit: TaskSource) => ({ id: hit._id, ...hit._source})),
        total: result.body.hits.total.value,
      };
    } catch (error) {
      return { items: [], total: 0, error }
    }
  }


  /**
   * Update a task
   * @param context 
   * @param itemTask 
   * @returns 
   */
  async update(context: RequestHandlerContext, id: string, dataTask: UpdateTaskBody) {
    try {

      this._createIndex(context);

      const client = context.core.opensearch.client.asCurrentUser;

      const result = await client.update({
        index: INDEX_PATTERN,
        id,
        body: {
          doc: {
            ...dataTask,
            updated_at: new Date(),
          }
        },
      });
      
      return result;
    } catch (error) {
      return false;
    }
  }

  /**
   * Delete a task.
   * @param context 
   * @param id
   * @returns 
   */
  async delete(context: RequestHandlerContext, id: string) {
    try {

      this._createIndex(context);

      const client = context.core.opensearch.client.asCurrentUser;

      const result = await client.delete({
        index: INDEX_PATTERN,
        id,
      });
      return result;
    } catch (error) {
      return false;
    }
  }
}

export default new TaskService();

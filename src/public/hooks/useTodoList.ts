import React, { useState, useEffect } from "react";

//Hooks
import useUITodoListProviderHook from "../providers/UITodoListProvider/hook";

//Interfaces and types
import { Task, TaskStatus } from "../../shared/interfaces/models";

//import { useOpenSearchDashboards } from '../../../../src/core/public';

export function useTodoList() {
  const { items, fnItems } = useUITodoListProviderHook();

  //const { notifications } = useOpenSearchDashboards().services;

  const [textNewTask, setTextNewTask] = useState<string>("");
  const [textUpdateTitle, setTextUpdateTitle] = useState<string>("");
  
  const [isModalEditOpen, setIsModalEditOpen] = useState<boolean>(false);
  const [idEdit, setIdEdit] = useState<string | null>(null);
  

  const addNewTask = async () => {
    
    try {
        const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'osd-xsrf': 'true'
        },
        body: JSON.stringify({
          title: textNewTask,
          status: TaskStatus.Pending,
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Error creating task: ${err}`);
      }

      const newTask = await response.json();
      fnItems.add(newTask);
      setTextNewTask("");
    } catch (error) {
      console.error(error);
    }
  };


  /**
   * Loads the TODO list of tasks.
   */
  const loadTasks = async () => {
    try {
      
      const response = await fetch("/api/tasks");
  
      if (!response.ok) {
        throw new Error(`Error getting the tasks`);
      }
  
      const result = await response.json();
  
      fnItems.change(result.items)

      /*notifications.toasts.addSuccess({
        title: 'Success!',
        text: 'Your operation was successful.',
      });*/

    } catch (error) {
      /*notifications.toasts.addDanger({
        title: 'Error',
        text: 'Something went wrong.',
      });*/
    }

  };


  /**
   * 
   * @param id 
   */
  const onDeleteTask = async (id?: string) => {

		try {
			
			if (!id) {
				throw new Error("ID is not valid.");
			}

			const response = await fetch(`/api/tasks/${id}`, {
				method: 'DELETE',
				headers: {
					//'Content-Type': 'application/json',
					'osd-xsrf': 'true'
				},
			});

			if (!response.ok) {
				const err = await response.text();
				throw new Error(`Error deleting task: ${err}`);
			}

			//await response.json();
			fnItems.removeById("id", id);

		} catch (error) {
			console.error(error);
		}
	};

  /**
   * 
   * @param id 
   * @param title 
   */
  const onUpdateTask = async (id: string, title: string) => {
    try {
			
			if (!id) {
				throw new Error("ID is not valid.");
			}

			const response = await fetch(`/api/tasks/${id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
					'osd-xsrf': 'true'
				},
        body: JSON.stringify({
          title: title,
        }),
			});

			if (!response.ok) {
				const err = await response.text();
				throw new Error(`Error updating task: ${err}`);
			}

      const task = fnItems.findBy('id', id);

      if (!task) {
				throw new Error(`Task not found.`);
      }
			//await response.json();
			fnItems.setBy('id', id, { ...task, title });

      setIdEdit(null);

		} catch (error) {
			console.error(error);
		}
  };

  const onUpdateStatusTask = async (id: string, newStatus: TaskStatus) => {
    try {
			
			if (!id) {
				throw new Error("ID is not valid.");
			}

      const task = fnItems.findBy('id', id);

			const response = await fetch(`/api/tasks/${id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
					'osd-xsrf': 'true'
				},
        body: JSON.stringify({
          title: task.title,
          status: newStatus,
        }),
			});

			if (!response.ok) {
				const err = await response.text();
				throw new Error(`Error updating task: ${err}`);
			}

      if (!task) {
				throw new Error(`Task not found.`);
      }
			
			fnItems.setBy('id', id, { ...task, status: newStatus });

      setIdEdit(null);

		} catch (error) {
			console.error(error);
		}
  }

  const onCompleteTask = (id: string) => {
    onUpdateStatusTask(id, TaskStatus.Completed)
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return {
    items,
    fnItems,
    textNewTask,
    setTextNewTask,
    isModalEditOpen,
    setIsModalEditOpen,
    idEdit,
    setIdEdit,
    textUpdateTitle,
    setTextUpdateTitle,
    addNewTask,
    onDeleteTask,
    onUpdateTask,
    onCompleteTask,
  };
}

import React from "react";
import { useTodoList } from "../../hooks/useTodoList";

// UI Components
import {
  EuiTitle,
  EuiFormControlLayout,
  EuiFormFieldset,
  EuiButton,
  EuiSpacer,
  EuiFlexGroup,
  EuiFlexItem,

  formatDate,
  EuiBasicTable,
  EuiBasicTableColumn,
  EuiHealth,
  EuiTableFieldDataColumnType,

  EuiLink,
  CustomItemAction,
  DefaultItemAction,

  EuiModal,
  EuiModalHeader,
  EuiModalHeaderTitle,
  EuiModalBody,
  EuiModalFooter,

} from "@elastic/eui";
import UITask from "../UITask";

import { Task, TaskStatus } from "../../../shared/interfaces/models";



export default function UITodoList() {
  const { items, textUpdateTitle, setTextUpdateTitle, idEdit, setIdEdit, textNewTask, setTextNewTask, addNewTask, onDeleteTask, onUpdateTask, onCompleteTask } =
  useTodoList();

  const getRowProps = (taskRow: Task) => {
    return {
      'data-testsubj': `row-task-item`,
      className: 'custom-task-item',
      // onClick: () => {},
    };
  };

  let actions: Array<DefaultItemAction<Task>> = [
    {
      name: 'Complete',
      description: 'Complete this task',
      icon: 'check',
      type: 'icon',
      onClick: (task: Task) => onCompleteTask(task.id),
    },
    {
      name: (task: Task) => (task.id ? 'Delete' : 'Remove'),
      description: 'Delete this task',
      icon: 'trash',
      color: 'danger',
      type: 'icon',
      onClick: (task: Task) => onDeleteTask(task.id),
      isPrimary: true,
    },
    {
      name: 'Edit',
      isPrimary: true,
      description: 'Edit this task',
      icon: 'pencil',
      type: 'icon',
      onClick: (task: Task) => {
        setTextUpdateTitle(task.title);
        setIdEdit(task.id);
      },
    },
  ];

  const columns: Array<EuiBasicTableColumn<Task>> = [
    {
      field: 'title',
      name: 'Title',
      mobileOptions: {
        render: (task: Task) => (
          <>
            {task.title}
          </>
        ),
        header: false,
        truncateText: false,
        enlarge: true,
        width: '100%',
      },
    },
    {
      field: 'created_at',
      name: 'Created at',
      render: (createdAt: Task['created_at']) => createdAt ? createdAt.toString() : '- No date -',
    },
    {
      field: 'status',
      name: 'Status',
      render: (status: Task['status']) => {
        const color = status == TaskStatus.Completed ? 'success' : 'danger';
        return <EuiHealth color={color}>{status}</EuiHealth>;
      },
    },
    {
      name: 'Actions',
      actions,
    },
  ];

  return (
    <>
      <EuiTitle>
        <h2>Look you list here:</h2>
      </EuiTitle>
      <EuiBasicTable
        data-testid="tbl_todo_list"
        tableCaption=""
        items={items}
        rowHeader="title"
        columns={columns}
        rowProps={getRowProps}
      />
      <EuiSpacer size="m" />
      <EuiFormFieldset legend={{ children: "Add Task" }}>
        {/* Form add new todo item */}
        <form
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            addNewTask();
          }}
        >
          <EuiFlexGroup>
            <EuiFlexItem>
              <EuiFormControlLayout isLoading={false} fullWidth>
                <input
                  data-testid="input_new_item"
                  value={textNewTask}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setTextNewTask(e.target.value)
                  }
                  type="text"
                  className="euiFieldText euiFieldText--fullWidth"
                />
              </EuiFormControlLayout>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiButton
                data-testid="button_add"
                fill
                iconType="plusInCircle"
                onClick={addNewTask}
              >
                Add
              </EuiButton>
            </EuiFlexItem>
          </EuiFlexGroup>
        </form>
      </EuiFormFieldset>
      {
        idEdit && (
          <EuiModal onClose={() => setIdEdit(null)}>
            <EuiModalHeader>
              <EuiModalHeaderTitle>
                Edit Task
              </EuiModalHeaderTitle>
            </EuiModalHeader>
  
            <EuiModalBody>
              <EuiFormControlLayout isLoading={false} fullWidth>
                <input
                  data-testid="input_update_item"
                  value={textUpdateTitle}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setTextUpdateTitle(e.target.value)
                  }
                  type="text"
                  className="euiFieldText euiFieldText--fullWidth"
                />
              </EuiFormControlLayout>
              , 
            </EuiModalBody>
  
            <EuiModalFooter>
              <EuiButton onClick={() => onUpdateTask(idEdit, textUpdateTitle)} fill>
                Save
              </EuiButton>
            </EuiModalFooter>
          </EuiModal>
        )
      }
    </>
  );
}

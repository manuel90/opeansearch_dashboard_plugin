import React from "react";

// UI Components
import { EuiButton, EuiSpacer } from "@elastic/eui";

//Interfaces and types
import { Task } from "../../shared/interfaces/models";

type TaskProps = {
  item: Task;
};

export default function UITask({ item }: React.FC<TaskProps>) {


  return (
    <div className={`item-${item.status}`}>
      #{item.id} - {item.title} (<em>{item.status}</em>)
      <EuiSpacer size="s" />
      <div>
        <EuiButton
          color="danger"
          iconType="trash"
          onClick={() => {}}
        ></EuiButton>
      </div>
      <EuiSpacer size="m" />
    </div>
  );
}

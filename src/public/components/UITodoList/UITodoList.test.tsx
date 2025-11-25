import React from "react";

import { describe, expect, test } from "@jest/globals";

import { render, screen, fireEvent, within, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import UITodoList from "./index.tsx";
import { UITodoListProvider } from "../../providers/UITodoListProvider/index.tsx";

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    text: () => {},
    json: () => Promise.resolve({
      id: "UZ34upoBNmV0owUhelm7",
      created_at: "2025-11-25T12:23:57.880Z",
      status: "pending",
      title: "Create a third act.",
      updated_at: "2025-11-25T12:23:57.880Z",
    }),
  })
);

test("First load TODO  Task list", () => {
  render(
    <UITodoListProvider>
      <UITodoList />
    </UITodoListProvider>
  );

  expect(screen.getByText("Look you list here:")).toBeInTheDocument();
});

test("Adding the First TODO Task item", async () => {

    render(
      <UITodoListProvider>
        <UITodoList />
      </UITodoListProvider>
    );


  const input = screen.getByTestId("input_new_item");

    fireEvent.change(input, {
      target: { value: "Create a third act." },
    });


  fireEvent.click(screen.getByTestId("button_add"));

  const tbl = screen.getByTestId("tbl_todo_list");
  await waitFor(() => {
    const matches = within(tbl).getAllByText("Create a third act.");
    expect(matches).toHaveLength(2);
  });
});

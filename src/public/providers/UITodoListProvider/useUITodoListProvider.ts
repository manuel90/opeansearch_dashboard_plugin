"use client";

import { useArrayState } from "../../hooks/useArrayState";

//Interfaces and types
import { Task } from "../../../shared/interfaces/models";

export default function useUITodoListProvider() {
  const [items, fnItems] = useArrayState<Task>([]);

  return {
    items,
    fnItems,
  };
}

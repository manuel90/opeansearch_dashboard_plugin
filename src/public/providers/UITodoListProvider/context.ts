import React, { createContext } from "react";

import { TodoItem } from "../../interfaces/Models";
import { ArrayActionsType } from "../../hooks/useArrayState";

type StoreVotesProviderContextType = {
  items: TodoItem[];
  fnItems: ArrayActionsType<TodoItem>;
};

const UITodoListProviderContext =
  createContext<StoreVotesProviderContextType | null>(null);
export default UITodoListProviderContext;

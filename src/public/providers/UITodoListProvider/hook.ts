import React, { useContext } from "react";

//Providers
import UITodoListProviderContext from "./context";

export default function useUITodoListProviderHook() {
  const context = useContext(UITodoListProviderContext);
  if (!context) {
    throw new Error(
      "useUITodoListProvider must be used within an UITodoListProvider"
    );
  }
  return context;
}

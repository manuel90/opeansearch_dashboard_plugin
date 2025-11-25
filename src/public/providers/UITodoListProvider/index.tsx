//Context
import React from "react";

import UITodoListProviderContext from "./context";

//Hooks
import useUITodoListProvider from "./useUITodoListProvider";

//Interfaces and types
export type UITodoListProviderProps = {
  children?: React.ReactNode;
};

export const UITodoListProvider = ({ children }: UITodoListProviderProps) => {
  const values = useUITodoListProvider();
  return (
    <UITodoListProviderContext.Provider value={values}>
      {children}
    </UITodoListProviderContext.Provider>
  );
};

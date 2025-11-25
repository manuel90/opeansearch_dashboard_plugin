import React, { useState } from "react";

/**
 * Author: Manuel Antonio Lopez Lara
 */

//Interfaces and types
export type ArrayActionsType<T> = {
  add: (newValue: T) => T;
  remove: (idx: number) => number;
  set: (idx: number | string, newValue: T) => T;
  change: (values: T[]) => void;
  exists: <T, K extends keyof T>(
    value: T,
    attribute: K | null
  ) => boolean;
  find: <T, K extends keyof T>(
    value: T,
    attribute: K | null
  ) => number;
  removeById: (keyId: keyof T, id: string | number) => void;
  findBy: (keyId: keyof T, id: string | number) => T | null;
  setBy: (keyId: keyof T, id: string | number, newValue: T) => T;
};

export type ArrayStateHookType<T> = [T[], ArrayActionsType<T>];

export function useArrayState<T>(
  initialState: T[] = []
): ArrayStateHookType<T> {
  const [state, setState] = useState<T[]>(initialState);

  const add = (newValue: T) : T => {
    setState((currentState: T[]) => {
      return [...currentState, newValue];
    });
    return newValue;
  };

  const remove = (index: number) => {
    setState((currentState: T[]) => {
      const newState = [...currentState];
      newState.splice(index, 1);
      const returnVal = [...newState];
      return [...newState];
    });
    return index;
  };

  const removeById = (keyId: keyof T, id: string | number): void => {
    setState((currentState: T[]) => {
      const idxItemFound = currentState.findIndex(
        (item: T) => item[keyId] === id
      );
      if (idxItemFound !== -1) {
        const newState = [...currentState];
        newState.splice(idxItemFound, 1);
        return newState;
      }
      return currentState;
    });
  };

  const set = (index: number | string, newValue: T) => {
    if (typeof index === "string") {
      index = parseInt(index);
    }
    setState((prevItems: T[]) => {
      const returnVal = prevItems.map((item: T, idx: number) =>
        idx === index ? { ...newValue } : item
      );
      return returnVal;
    });
    return newValue;
  };

  const setBy = (keyId: keyof T, id: string | number, newValue: T) => {
    setState((prevItems: T[]) => {
      const returnVal = prevItems.map((item: T) =>
        item[keyId] === id ? { ...newValue } : item
      );
      return returnVal;
    });
    return newValue;
  };

  const change = (values: T[]) => {
    setState([...values]);
  };

  const find = <T, K extends keyof T>(
    value: T,
    attribute: K | null = null
  ): number => {
    if (attribute !== null) {
      return state.findIndex((item: T) => item[attribute] === value[attribute]);
    }
    return state.findIndex((item: T) => item === value);
  };

  const findBy = <T>(
    keyId: keyof T,
    id: string | number
  ): T | null => {
    return state.find((item: T) => item[keyId] === id) || null;
  };

  const exists = <T, K extends keyof T>(
    value: T,
    attribute: K | null = null
  ): boolean => {
    return find(value, attribute) !== -1;
  };

  return [state, { add, remove, set, change, exists, find, findBy, setBy, removeById }];
}

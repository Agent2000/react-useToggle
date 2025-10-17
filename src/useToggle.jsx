import { useReducer } from "react";

export const useToggle = (defaultValue) => {
  const data = defaultValue;

  const initialState = {
    current: data[0],
    idx: 0,
  };

  const reducer = (state, action) => {
    if (!action.type) {
      const nextIdx = state.idx + 1 > data.length - 1 ? 0 : state.idx + 1;

      return {
        current: data[nextIdx],
        idx: nextIdx,
      };
    }

    const idx = data.findIndex((item) => item === action.type);
    if (idx !== -1) {
      return {
        current: data[idx],
        idx: idx,
      };
    }

    throw new Error();
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const toggleValue = (value) => {
    dispatch({
      type: value,
    });
  };

  return [state, toggleValue];
};

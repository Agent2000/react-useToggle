import { useReducer } from "react";
import { useToggle } from "./useToggle";

export const Demo = () => {
  const [toggleState, setToggleState] = useToggle(false);

  const initialState = {
    count: 0,
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "INC":
        return {
          count: state.count + 1,
        };
      case "DESC":
        return {
          count: state.count - 1,
        };
    }
    throw new Error();
  };

  const [reducerState, dispatch] = useReducer(reducer, initialState);

  const handlePlusClick = () => {
    dispatch({
      type: "INC",
    });
  };

  const handleMinusClick = () => {
    dispatch({
      type: "DESC",
    });
  };

  return (
    <>
      <div>
        <p>Reduce state: {reducerState.count}</p>
        <button style={{ width: "50px", display: "inline-block" }} onClick={handlePlusClick}>
          +
        </button>
        <button style={{ width: "50px", display: "inline-block" }} onClick={handleMinusClick}>
          -
        </button>
      </div>
      <div>
        <p>Value {toggleState.toString()}</p>
        <button onClick={() => setToggleState()}>Toggle</button>
        <button onClick={() => setToggleState(true)}>Set true</button>
        <button onClick={() => setToggleState(false)}>Set false</button>
      </div>
    </>
  );
};

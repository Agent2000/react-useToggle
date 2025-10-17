import { useToggle } from "./useToggle";

export const Demo = () => {
  const [toggleState, setToggleState] = useToggle(["blue", "orange", "cyan", "teal", "light", "dark"]);

  return (
    <>
      <div></div>
      <div>
        <p>Value: {toggleState?.current?.toString()}</p>
        <button onClick={() => setToggleState()}>Toggle</button>
        <button onClick={() => setToggleState("dark")}>Set dark</button>
        <button onClick={() => setToggleState("light")}>Set light</button>
      </div>
    </>
  );
};

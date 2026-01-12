import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      0;
  }
}
export default function App() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div className="App">
      {count}
      <h1>Use Reducer</h1>
      <button onClick={() => dispatch({ type: "increment" })}>
        Increnemnt
      </button>{" "}
      <button onClick={() => dispatch({ type: "decrement" })}>
        Decrenemnt
      </button>{" "}
    </div>
  );
}

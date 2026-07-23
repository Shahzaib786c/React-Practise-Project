import { useState } from "react";
import Incr from "./Components/Incr";

const App = () => {
  const [count, setCount] = useState(0);
  const counter = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <Incr count={count} onClick={counter} />
    </div>
  );
};

export default App;

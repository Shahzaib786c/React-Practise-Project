import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const counter = () => {
    setCount(count + 1);
  };
  return (
    <div>
      count={counter}
    </div>
  );
};

export default App;

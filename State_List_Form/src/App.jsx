import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import { useState } from "react";
// import Incr from "./Components/Incr";
import "./App.css";
import Layout from "./Layouts/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  // { path: "/", element: <Home /> },
  // { path: "/about", element: <About /> },
  // { path: "/Contact", element: <Contact /> },
]);

const App = () => {
  // const [count, setCount] = useState(0);
  // const counter = () => {
  //   setCount(count + 1);
  // };

  return (
    <div>
      {/* <Incr count={count} onClick={counter} /> */}
      <Contact
      
      />

      <RouterProvider router={router} />
    </div>
  );
};

export default App;

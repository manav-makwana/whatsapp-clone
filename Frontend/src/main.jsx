import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import { Login } from "./Pages/index.js";
import { Mainpage } from "./Pages/index.js";
import { Msg } from "./Pages/index.js";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Mainpage />}></Route>
        <Route path="login" element={<Login />}></Route>
        <Route path="msgpage/:id" element={<Msg />}></Route>
      </Route>
    </Routes>
  </BrowserRouter>,
);

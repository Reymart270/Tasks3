import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // <- must exist and include @tailwind directives
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Tasks from "./pages/Tasks.jsx";
import TaskDetails from "./pages/TaskDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/All-tasks",
    element: <Tasks />,
    children: [{ path: ":Id", element: <TaskDetails /> }],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Contact from "./pages/Contact";
import AddContact from "./pages/AddContact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Contact /> },
      { path: "add", element: <AddContact /> },
      { path: "edit/:id", element: <AddContact /> },
    ],
  },
]);

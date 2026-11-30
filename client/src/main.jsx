import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div className='underline text-3xl font-bold'>Hello World</div>,
  },
]);

createRoot(document.getElementById('root')).render(
 <RouterProvider router={router} />
)

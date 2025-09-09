import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import Error from "../Pages/Error/Error";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Shop from "../Pages/Shop/Shop";
import Category from "../Pages/category/Category";
import Contact from "../Pages/Contact/Contact";
import Singleproduct from "../Pages/Singleproduct/Singleproduct";

const router = createBrowserRouter([
  {
    path: "/",  
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/category",
        element: <Category />,
      },
      {
        path: "/singleproduct/:id",
        element: <Singleproduct />,
      },
    ],
  },
]);

export default router;

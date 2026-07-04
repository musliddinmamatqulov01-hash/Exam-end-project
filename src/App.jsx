import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { GuestRoute } from "./components/GuestRoute";
import Home from "./components/Home";
import Delivery from "./components/About";
import Contacts from "./components/Contact";
import Payment from "./components/Payment";
import NotFound from "./components/NotFound";

const Section = lazy(() => import('./components/Section'));
const Login = lazy(() => import('./components/Login'));
const ProductInfo = lazy(() => import('./components/ProductInfo'));

const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <GuestRoute>
        <Suspense fallback={<div>Loading...</div>}>
          <Login />
        </Suspense>
      </GuestRoute>   
    )
  },
  {
    path: '/',
    element: <Home />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Suspense fallback={<div>Loading...</div>}>
              <Section />
            </Suspense>
          </ProtectedRoute>
        )
      },
      {
        path: 'about',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
           <Delivery/>
          </Suspense>
        )
      },
      {
        path: 'products',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
        <Contacts/>
          </Suspense>
        )
      },
      {
        path: "payments",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Payment />
          </Suspense>
        )
      },
      {
        path: "product/:id",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <ProductInfo />
          </Suspense>
        )
      },
      {
        path: "*",
        element: <NotFound />
      }
    ]
  }
]);

const App = () => {
  return <RouterProvider router={router} />;
}

export default App;
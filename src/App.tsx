import { createHashRouter, RouterProvider } from "react-router";
import { MutationCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuthContextProvider from "./context/AuthContextProvider";
import SiteShell from "./components/layout/SiteShell";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import { useEffect, useState, lazy, Suspense, type ComponentType } from "react";
import { errorMessage } from "./api/client";
const HomePage = lazy(() => import("./pages/store-pages").then((m) => ({ default: m.HomePage }))),
  ProductsPage = lazy(() =>
    import("./pages/store-pages").then((m) => ({ default: m.ProductsPage })),
  ),
  ProductDetailsPage = lazy(() =>
    import("./pages/store-pages").then((m) => ({ default: m.ProductDetailsPage })),
  ),
  CategoriesPage = lazy(() =>
    import("./pages/store-pages").then((m) => ({ default: m.CategoriesPage })),
  ),
  BrandsPage = lazy(() => import("./pages/store-pages").then((m) => ({ default: m.BrandsPage }))),
  WishlistPage = lazy(() =>
    import("./pages/store-pages").then((m) => ({ default: m.WishlistPage })),
  ),
  CartPage = lazy(() => import("./pages/store-pages").then((m) => ({ default: m.CartPage }))),
  CheckoutPage = lazy(() =>
    import("./pages/store-pages").then((m) => ({ default: m.CheckoutPage })),
  ),
  OrdersPage = lazy(() => import("./pages/store-pages").then((m) => ({ default: m.OrdersPage }))),
  AccountPage = lazy(() => import("./pages/store-pages").then((m) => ({ default: m.AccountPage })));
const LoginPage = lazy(() => import("./pages/auth-pages").then((m) => ({ default: m.LoginPage }))),
  RegisterPage = lazy(() =>
    import("./pages/auth-pages").then((m) => ({ default: m.RegisterPage })),
  ),
  ForgotPasswordPage = lazy(() =>
    import("./pages/auth-pages").then((m) => ({ default: m.ForgotPasswordPage })),
  ),
  ChangePasswordPage = lazy(() =>
    import("./pages/auth-pages").then((m) => ({ default: m.ChangePasswordPage })),
  );
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false } },
  mutationCache: new MutationCache({
    onError(error) {
      window.dispatchEvent(new CustomEvent("freshcart:toast", { detail: errorMessage(error) }));
    },
    onSuccess() {
      window.dispatchEvent(
        new CustomEvent("freshcart:toast", { detail: "Done — your FreshCart is up to date." }),
      );
    },
  }),
});
function OfflineBanner() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", on);
    };
  }, []);
  return online ? null : (
    <div className="offline-banner" role="status">
      You're offline right now. Check your connection.
    </div>
  );
}
function FeedbackToast() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const on = (event: Event) => {
      setMessage((event as CustomEvent<string>).detail);
      window.setTimeout(() => setMessage(""), 3200);
    };
    window.addEventListener("freshcart:toast", on);
    return () => window.removeEventListener("freshcart:toast", on);
  }, []);
  return message ? (
    <div className="notice" role="status">
      {message}
    </div>
  ) : null;
}
function NotFound() {
  return (
    <main className="wrap page-content">
      <div className="empty">
        <h1>This page wandered off.</h1>
        <p>Let's get you back to the good stuff.</p>
        <a className="button button-green" href="#/">
          Back home →
        </a>
      </div>
    </main>
  );
}
const router = createHashRouter([
  {
    path: "/",
    element: <SiteShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "products/:id", element: <ProductDetailsPage /> },
      { path: "categories", element: <CategoriesPage /> },
      { path: "categories/:id", element: <CategoriesPage /> },
      { path: "brands", element: <BrandsPage /> },
      { path: "brands/:id", element: <BrandsPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "change-password", element: <ChangePasswordPage /> },
          { path: "cart", element: <CartPage /> },
          { path: "wishlist", element: <WishlistPage /> },
          { path: "checkout", element: <CheckoutPage /> },
          { path: "orders", element: <OrdersPage /> },
          { path: "account", element: <AccountPage /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <Suspense fallback={<div className="page-loader">Loading FreshCart…</div>}>
          <RouterProvider router={router} />
        </Suspense>
        <OfflineBanner />
        <FeedbackToast />
      </AuthContextProvider>
      {import.meta.env.DEV && <Devtools />}
    </QueryClientProvider>
  );
}
function Devtools() {
  const [Tools, setTools] = useState<ComponentType<{ initialIsOpen: boolean }> | null>(null);
  useEffect(() => {
    void import("@tanstack/react-query-devtools").then((m) => setTools(() => m.ReactQueryDevtools));
  }, []);
  return Tools ? <Tools initialIsOpen={false} /> : null;
}

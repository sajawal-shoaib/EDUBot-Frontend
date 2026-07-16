import { Outlet } from "react-router-dom";

/**
 * Wraps /login and /register. Deliberately unopinionated about layout —
 * Login uses a full-bleed split screen, Register uses a centered card —
 * so each page controls its own presentation via <Outlet />.
 */
function AuthLayout() {
  return <Outlet />;
}

export default AuthLayout;

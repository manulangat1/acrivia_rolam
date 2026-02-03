import * as React from "react";
import { Navigate } from "react-router";

function hasAuthCookie() {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((c) => c.trim().startsWith("jobzy_auth=1"));
}

export function PrivateRoute({
  children,
  redirectTo = "/auth/sign-in",
}: {
  children: React.ReactNode;
  redirectTo?: string;
}) {
  if (!hasAuthCookie()) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}


import * as React from "react";
import type { Route } from "./+types/auth.sign-in";
import AuthHome from "../Auth/Home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign in | Jobzy" },
    { name: "description", content: "Sign in to your Jobzy account." },
  ];
}

export default function AuthSignInRoute() {
  return <AuthHome />;
}


import * as React from "react";
import type { Route } from "./+types/auth.sign-up";
import SignUp from "../Auth/SignUp";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign up | Jobzy" },
    { name: "description", content: "Create your Jobzy account." },
  ];
}

export default function AuthSignUpRoute() {
  return <SignUp />;
}


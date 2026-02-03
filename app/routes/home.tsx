import type { Route } from "./+types/home";
import * as React from "react";
import { redirect } from "react-router";
import { PrivateRoute } from "../reusable/PrivateRoute";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home | Jobzy" },
    { name: "description", content: "Jobzy home." },
  ];
}

function cookieHasAuth(cookie: string) {
  return cookie
    .split(";")
    .some((c) => c.trim().toLowerCase().startsWith("jobzy_auth=1"));
}

export async function loader({ request }: Route.LoaderArgs) {
  const headerCookie = request.headers.get("Cookie") ?? "";
  const clientCookie =
    typeof document !== "undefined" ? document.cookie ?? "" : "";
  const cookie = headerCookie || clientCookie;

  if (!cookieHasAuth(cookie)) {
    throw redirect("/auth/sign-in");
  }

  return null;
}

export default function Home() {
  return (
    <PrivateRoute>
      <main className="min-h-dvh flex flex-col md:flex-row">
        <section className="flex-1 bg-blue-600 text-white flex items-center justify-center px-6 py-12 md:px-12">
          <div className="max-w-md">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Welcome to Jobzy
            </h1>
            <p className="text-sm md:text-base text-blue-50">
              Find your next opportunity or the perfect hire with a modern,
              streamlined experience.
            </p>
          </div>
        </section>

        <section className="flex-1 flex items-center justify-center px-6 py-12 md:px-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Jobzy!
            </h2>
          </div>
        </section>
      </main>
    </PrivateRoute>
  );
}

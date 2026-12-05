"use client";

// "use client" = this component also runs in the browser, because it needs
// to show the error message and "Logging in…" while the form is sending.

import { useActionState } from "react";
import { login, type LoginState } from "./actions";
import { useText } from "@/components/LanguageProvider";
import LanguageSwitch from "@/components/LanguageSwitch";

const initialState: LoginState = { error: null };

export default function LoginPage() {
  // useActionState runs the server action `login` when the form is submitted,
  // and gives us its latest result (`state`) and whether it's still running.
  const text = useText();
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main className="flex flex-1 flex-col justify-center px-6 py-10 max-w-md w-full mx-auto">
      <div className="mb-6 flex justify-end">
        <LanguageSwitch />
      </div>
      <h1 className="text-4xl font-bold mb-2">{text.appName}</h1>
      <p className="text-xl text-gray-700 mb-8">{text.login.title}</p>

      <form action={formAction} className="flex flex-col gap-6">
        <label className="flex flex-col gap-2 text-xl font-semibold">
          {text.login.email}
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className="h-16 rounded-xl border-2 border-gray-800 px-4 text-xl font-normal"
          />
        </label>

        <label className="flex flex-col gap-2 text-xl font-semibold">
          {text.login.password}
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="h-16 rounded-xl border-2 border-gray-800 px-4 text-xl font-normal"
          />
        </label>

        {state.error && (
          <p role="alert" className="rounded-xl bg-red-100 p-4 text-xl text-red-900">
            {text.login[state.error]}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="h-16 rounded-xl bg-green-700 text-2xl font-bold text-white active:bg-green-800 disabled:opacity-60"
        >
          {pending ? text.login.loading : text.login.button}
        </button>
      </form>
    </main>
  );
}

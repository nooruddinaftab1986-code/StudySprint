"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          // React resets the form after each action; defaultValue restores
          // the typed text on error and is empty after success.
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          aria-invalid={state.fieldError ? true : undefined}
          aria-describedby={state.fieldError ? "deck-name-error" : undefined}
          className="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.fieldError && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-700">
          {state.fieldError}
        </p>
      )}
      {state.formError && (
        <p role="alert" className="text-sm text-red-700">
          {state.formError}
        </p>
      )}
    </form>
  );
}

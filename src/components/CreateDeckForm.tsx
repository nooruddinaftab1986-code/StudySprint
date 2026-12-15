"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";
import { buttonPrimary, field, fieldError } from "./ui";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="font-bold">
        New deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          // React resets the form after each action; defaultValue restores
          // the typed text on error and is empty after success.
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          placeholder="For example, Biology"
          aria-invalid={state.fieldError ? true : undefined}
          aria-describedby={state.fieldError ? "deck-name-error" : undefined}
          className={`${field} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={buttonPrimary}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.fieldError && (
        <p id="deck-name-error" role="alert" className={fieldError}>
          {state.fieldError}
        </p>
      )}
      {state.formError && (
        <p role="alert" className={fieldError}>
          {state.formError}
        </p>
      )}
    </form>
  );
}

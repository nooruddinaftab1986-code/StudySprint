"use client";

import { useActionState } from "react";
import type { AddCardState } from "@/app/decks/[id]/actions";

const initialState: AddCardState = {};

type AddCard = (prev: AddCardState, formData: FormData) => Promise<AddCardState>;

type Side = "front" | "back";
const LABELS: Record<Side, string> = {
  front: "Front (question)",
  back: "Back (answer)",
};

/** `action` is addCardAction bound to the deck id by the server page. */
export function AddCardForm({ action }: { action: AddCard }) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      {(["front", "back"] as const).map((side) => {
        const error = state.fieldErrors?.[side];
        return (
          <div key={side} className="flex flex-col gap-1">
            <label htmlFor={`card-${side}`} className="font-medium">
              {LABELS[side]}
            </label>
            <textarea
              // React resets the form after each action; defaultValue restores
              // the typed text on error and is empty after success.
              id={`card-${side}`}
              name={side}
              rows={2}
              defaultValue={state.values?.[side] ?? ""}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `card-${side}-error` : undefined}
              className="rounded border border-gray-300 px-3 py-2"
            />
            {error && (
              <p id={`card-${side}-error`} role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      {state.formError && (
        <p role="alert" className="text-sm text-red-700">
          {state.formError}
        </p>
      )}
    </form>
  );
}

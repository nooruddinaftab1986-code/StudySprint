"use server";

import { revalidatePath } from "next/cache";
import { addCard } from "@/lib/db/cards";
import { getDeck } from "@/lib/db/decks";
import {
  validateCard,
  type CardErrors,
  type CardInput,
} from "@/lib/card-validation";
import { isValidId } from "@/lib/id-validation";

export type AddCardState = {
  fieldErrors?: CardErrors;
  formError?: string;
  /** Echoes the submitted values so the form keeps them after an error. */
  values?: CardInput;
};

const GENERIC_ERROR = "Something went wrong. Please try again.";

function field(formData: FormData, name: string): string {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw : "";
}

/**
 * Bound to a deck id by the deck page (`addCardAction.bind(null, deckId)`).
 * Everything is re-validated here, since any visitor can call it (PRD SEC5).
 */
export async function addCardAction(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const values: CardInput = {
    front: field(formData, "front"),
    back: field(formData, "back"),
  };

  if (!isValidId(deckId)) return { formError: "Deck not found", values };

  const result = validateCard(values);
  if (!result.ok) return { fieldErrors: result.errors, values };

  try {
    if (!(await getDeck(deckId))) return { formError: "Deck not found", values };
    await addCard(deckId, result.value);
  } catch (err) {
    console.error(err instanceof Error ? err.message : "addCard failed");
    return { formError: GENERIC_ERROR, values };
  }

  revalidatePath(`/decks/${deckId}`);
  return {};
}

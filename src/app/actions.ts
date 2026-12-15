"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/db/decks";
import { validateDeckName } from "@/lib/deck-validation";

export type CreateDeckState = {
  fieldError?: string;
  formError?: string;
  /** Echoes the submitted value so the form keeps it after an error. */
  name?: string;
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";

  const result = validateDeckName(name);
  if (!result.ok) return { fieldError: result.error, name };

  try {
    await createDeck(result.value);
  } catch (err) {
    console.error(err instanceof Error ? err.message : "createDeck failed");
    return { formError: "Something went wrong. Please try again.", name };
  }

  revalidatePath("/");
  return {};
}

"use client";

import { useActionState } from "react";
import { sendMessageAction } from "@/actions";

export default function MessageForm({
  propertyId,
  peerId,
}: {
  propertyId: string;
  peerId: string;
}) {
  const [state, formAction, isPending] = useActionState(sendMessageAction, {
    error: "",
    content: "",
  });

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <input type="hidden" name="propertyId" value={propertyId} />
      <input type="hidden" name="peerId" value={peerId} />

      <div className="border-field-border rounded-card relative border bg-white">
        <label htmlFor="message" className="sr-only">
          Envoyer un message
        </label>
        <textarea
          id="message"
          name="content"
          defaultValue={state.content}
          placeholder="Envoyer un message"
          required
          maxLength={2000}
          rows={2}
          className="block w-full resize-none bg-transparent p-3 pr-14 text-sm"
        />
        <button
          type="submit"
          disabled={isPending}
          aria-label="Envoyer"
          className="bg-main-red hover:bg-dark-orange rounded-small absolute right-3 bottom-3 flex size-8 items-center justify-center text-white disabled:opacity-70"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </button>
      </div>

      {state.error && (
        <p role="alert" className="text-main-red text-sm">
          {state.error}
        </p>
      )}
    </form>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Fragment } from "react";
import { getConversations, getMessages, getProperty } from "@/api";
import MessageForm from "@/components/MessageForm";
import type { Conversation } from "@/types";

export const metadata: Metadata = {
  title: "Messagerie | Kasa",
};

// Afficher l'heure à Paris, sinon le serveur prend son propre fuseau
const timeFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Paris",
});

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Paris",
});

export default async function MessagesPage({
  searchParams,
}: PageProps<"/messages">) {
  const { property, peer } = await searchParams;
  const requestedConversation =
    typeof property === "string" && typeof peer === "string"
      ? { propertyId: property, peerId: peer }
      : null;

  // Lire les messages avant la liste, car les ouvrir les marque comme lus
  const messages = requestedConversation
    ? await getMessages(
        requestedConversation.propertyId,
        requestedConversation.peerId,
      )
    : null;
  const conversations = await getConversations();

  // Revenir à la connexion si le token n'est plus valide
  if (conversations.status === 401 || messages?.status === 401) {
    redirect("/login?next=/messages");
  }

  const conversation = conversations.data?.find(
    (listedConversation) =>
      listedConversation.property_id === requestedConversation?.propertyId &&
      String(listedConversation.peer.id) === requestedConversation.peerId,
  );
  // Charger le logement seulement si la conversation n'a pas encore de message
  const propertyResponse =
    requestedConversation && !conversation
      ? await getProperty(requestedConversation.propertyId)
      : null;

  if (propertyResponse?.status === 404) {
    notFound();
  }

  const propertyTitle =
    conversation?.property_title ?? propertyResponse?.data?.title;
  const host = propertyResponse?.data?.host;
  const peerProfile =
    conversation?.peer ??
    (String(host?.id) === requestedConversation?.peerId ? host : undefined);

  // Créer une conversation provisoire pour afficher l'hôte avant le premier message
  const newConversation: Conversation | undefined =
    requestedConversation && !conversation && propertyTitle && peerProfile
      ? {
          property_id: requestedConversation.propertyId,
          property_title: propertyTitle,
          peer: peerProfile,
          last_message: "",
          last_message_at: "",
          unread: 0,
        }
      : undefined;
  const conversationList = newConversation
    ? [newConversation, ...(conversations.data ?? [])]
    : (conversations.data ?? []);

  return (
    <div className="mx-auto w-full max-w-[1059px] px-4 py-10">
      <div className="rounded-card bg-light-orange min-h-[814px] shadow-[0px_4px_14px_3px_rgba(0,0,0,0.05)] md:grid md:grid-cols-[376px_1fr]">
        <div
          // Sur mobile, montrer soit la liste soit la conversation, jamais les deux
          className={`${requestedConversation ? "hidden md:flex" : "flex"} md:rounded-l-card flex-col gap-4 bg-white px-2 py-3`}
        >
          <div className="px-2 py-4">
            <Link href="/" className="back-link">
              <span aria-hidden="true">←</span> Retour
            </Link>
          </div>

          <h1 className="px-2 text-[32px] leading-[1.426] font-medium">
            Messages
          </h1>

          {conversations.error && (
            <p role="alert" className="px-2 text-sm">
              {conversations.error}
            </p>
          )}
          {conversations.data && conversationList.length === 0 && (
            <p className="text-dark-grey px-2 text-sm">
              Aucune conversation pour le moment.
            </p>
          )}

          <ul>
            {conversationList.map((listedConversation) => {
              const isSelected =
                listedConversation === conversation ||
                listedConversation === newConversation;

              return (
                <li
                  key={`${listedConversation.property_id}-${listedConversation.peer.id}`}
                >
                  <Link
                    href={`/messages?property=${listedConversation.property_id}&peer=${listedConversation.peer.id}`}
                    aria-current={isSelected ? "page" : undefined}
                    className={`${isSelected ? "bg-light-orange" : "bg-white"} border-light-grey flex items-center gap-5 border-b px-2.5 py-2`}
                  >
                    {listedConversation.peer.picture ? (
                      <Image
                        src={listedConversation.peer.picture}
                        alt=""
                        width={45}
                        height={45}
                        className="rounded-small size-[45px] shrink-0 object-cover"
                      />
                    ) : (
                      <span className="bg-light-grey rounded-small size-[45px] shrink-0" />
                    )}
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span
                        className={`text-sm ${listedConversation.unread > 0 || isSelected ? "font-medium" : ""}`}
                      >
                        {listedConversation.peer.name}
                      </span>
                      <span className="text-dark-grey truncate text-xs">
                        {listedConversation.last_message ||
                          listedConversation.property_title}
                      </span>
                    </span>
                    <span className="flex flex-col items-end gap-3">
                      <span className="text-dark-grey text-xs">
                        {listedConversation.last_message_at &&
                          timeFormat.format(
                            new Date(listedConversation.last_message_at),
                          )}
                      </span>
                      {listedConversation.unread > 0 && (
                        <span className="bg-main-red size-1.5 rounded-full">
                          <span className="sr-only">Non lu</span>
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <section
          aria-label="Conversation"
          className={`${requestedConversation ? "flex" : "hidden md:flex"} min-w-0 flex-col`}
        >
          {!requestedConversation && (
            <p className="text-dark-grey p-6 text-sm">
              Sélectionnez une conversation.
            </p>
          )}

          {requestedConversation && (
            <>
              <div className="px-4 pt-4 md:hidden">
                <Link href="/messages" className="back-link">
                  <span aria-hidden="true">←</span> Retour
                </Link>
              </div>

              {messages?.error && (
                <p role="alert" className="px-6 pt-6 text-sm">
                  {messages.error}
                </p>
              )}
              {messages?.data?.length === 0 && (
                <p className="text-dark-grey px-6 pt-6 text-sm">
                  Commencez la conversation au sujet de « {propertyTitle} ».
                </p>
              )}

              <ul className="flex flex-1 flex-col gap-6 p-6">
                {messages?.data?.map((message, index, messageList) => {
                  // Mettre les messages de l'autre à gauche et les miens à droite
                  const isFromPeer =
                    String(message.sender_id) === requestedConversation.peerId;
                  const day = dateFormat.format(new Date(message.created_at));
                  // Afficher la date seulement quand le jour change
                  const isNewDay =
                    index > 0 &&
                    day !==
                      dateFormat.format(
                        new Date(messageList[index - 1].created_at),
                      );

                  return (
                    <Fragment key={message.id}>
                      {isNewDay && (
                        <li className="text-dark-grey flex items-center gap-2 text-xs capitalize">
                          <span className="bg-dark-grey h-px flex-1" />
                          {day}
                          <span className="bg-dark-grey h-px flex-1" />
                        </li>
                      )}
                      <li
                        className={`${isFromPeer ? "" : "flex-row-reverse"} flex items-start gap-1.5`}
                      >
                        {isFromPeer && peerProfile?.picture ? (
                          <Image
                            src={peerProfile.picture}
                            alt=""
                            width={28}
                            height={28}
                            className="size-7 shrink-0 rounded-md object-cover"
                          />
                        ) : (
                          <span className="bg-dark-grey size-7 shrink-0 rounded-md" />
                        )}
                        <div
                          className={`${isFromPeer ? "" : "items-end"} flex max-w-[80%] flex-col gap-2`}
                        >
                          <p className="text-dark-grey text-xs">
                            {isFromPeer
                              ? (peerProfile?.name ?? "Utilisateur")
                              : "Vous"}
                            <span aria-hidden="true"> ● </span>
                            {timeFormat.format(new Date(message.created_at))}
                          </p>
                          <p
                            className={`${
                              isFromPeer
                                ? "border-light-grey rounded-[0px_20px_20px_20px] border bg-white"
                                : "bg-dark-orange rounded-[20px_0px_20px_20px] text-white"
                            } p-3 text-xs break-words whitespace-pre-wrap`}
                          >
                            {message.content}
                          </p>
                        </div>
                      </li>
                    </Fragment>
                  );
                })}
              </ul>

              {/* Coller le champ d'envoi en bas de l'écran */}
              <div className="border-light-grey sticky bottom-0 border-t bg-white px-4 py-4 md:px-8">
                <MessageForm
                  // Changer la clé pour vider le champ quand on change de conversation
                  key={`${requestedConversation.propertyId}-${requestedConversation.peerId}`}
                  propertyId={requestedConversation.propertyId}
                  peerId={requestedConversation.peerId}
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

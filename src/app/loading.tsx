export default function Loading() {
  return (
    <div
      role="status"
      className="mx-auto flex w-full max-w-[1163px] flex-col gap-10 px-6 py-10"
    >
      <p className="sr-only">Chargement des logements</p>
      <div className="rounded-large bg-light-grey h-[458px] w-full animate-pulse" />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <li
            key={index}
            className="rounded-card bg-light-grey h-[552px] animate-pulse"
          />
        ))}
      </ul>
    </div>
  );
}

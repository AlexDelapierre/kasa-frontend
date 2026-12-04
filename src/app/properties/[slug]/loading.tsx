export default function Loading() {
  return (
    <div
      role="status"
      className="mx-auto flex w-full max-w-[1019px] flex-col gap-2.5 px-4 pt-2.5 pb-10 lg:gap-6 lg:px-6 lg:pt-10"
    >
      <p className="sr-only">Chargement du logement</p>
      <div className="rounded-card bg-light-grey h-9 w-[189px] animate-pulse" />
      <div className="grid gap-2.5 lg:grid-cols-[616px_345px] lg:gap-x-2.5 lg:gap-y-6">
        <div className="rounded-card bg-light-grey h-[422px] animate-pulse lg:h-[358px]" />
        <div className="rounded-card bg-light-grey h-[489px] animate-pulse lg:col-start-1" />
        <div className="rounded-card bg-light-grey h-[281px] animate-pulse lg:col-start-2 lg:row-start-1" />
      </div>
    </div>
  );
}

import AskSoroi from "./AskSoroi";

type AppStatus = "live" | "coming-soon";

type SoroiApp = {
  name: string;
  description: string;
  href: string;
  status: AppStatus;
};

const apps: SoroiApp[] = [
  {
    name: "Media Portal",
    description:
      "Property photography, fact sheets, e-brochures, and brand assets for Soroi Collection.",
    href: "https://soroi-media-portal.vercel.app",
    status: "live",
  },
  {
    name: "Newsletter Studio",
    description:
      "Drag-and-drop editor for building on-brand Soroi newsletters, with portal photography built in.",
    href: "https://media.soroi.com/admin/newsletter-studio",
    status: "live",
  },
  {
    name: "Gift Voucher Generator",
    description:
      "Issue, track and print numbered Soroi gift vouchers for every property, with redemption status.",
    href: "https://media.soroi.com/admin/vouchers",
    status: "live",
  },
  {
    name: "Quotation Maker",
    description:
      "Generate accurate, on-brand travel quotations across the Soroi Collection portfolio.",
    href: "https://soroi-quotation-maker.vercel.app/login",
    status: "live",
  },
  {
    name: "Rate Sheet Editor",
    description:
      "Hosted rate sheet editor for the contracting team, with AI-assisted edits.",
    href: "#",
    status: "coming-soon",
  },
  {
    name: "Flyer Maker",
    description:
      "Create on-brand flyers and other marketing material for the Soroi Collection.",
    href: "https://soroi.infinityfree.me/?i=1",
    status: "live",
  },
  {
    name: "Email Signature Generator",
    description:
      "Generate on-brand email signatures for Outlook and other clients across the team.",
    href: "https://claude.ai/artifact/XYziL2WmTGUHn5EXSxQJwQ",
    status: "live",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-parchment dark:bg-ink">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16 sm:px-10">
        <header className="mb-12">
          <p className="text-sm font-medium tracking-[0.15em] text-bronze uppercase">
            Soroi Collection
          </p>
          <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight text-tsavo-earth dark:text-parchment">
            LMOLE
          </h1>
          <p className="mt-2 max-w-xl text-base text-ink-mid dark:text-parchment-dark">
            Let&apos;s Make Our Lives Easier — one place to launch every Soroi
            sister app.
          </p>
        </header>

        <AskSoroi />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <AppTile key={app.name} app={app} />
          ))}
        </div>
      </main>
    </div>
  );
}

function AppTile({ app }: { app: SoroiApp }) {
  const isLive = app.status === "live";

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-tsavo-earth dark:text-parchment">
          {app.name}
        </h2>
        <StatusBadge status={app.status} />
      </div>
      <p className="mt-2 text-sm leading-6 text-ink-mid dark:text-parchment-dark">
        {app.description}
      </p>
    </>
  );

  const baseClasses =
    "block rounded-2xl border border-parchment-line bg-white p-6 shadow-sm dark:border-taupe dark:bg-tsavo-earth";

  if (!isLive) {
    return (
      <div className={`${baseClasses} cursor-not-allowed opacity-60`}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={app.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} transition-colors hover:border-bronze hover:shadow-md`}
    >
      {content}
    </a>
  );
}

function StatusBadge({ status }: { status: AppStatus }) {
  if (status === "live") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-bronze/10 px-2.5 py-0.5 text-xs font-medium text-tsavo-earth dark:text-bronze">
        <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
        Live
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-parchment-mid px-2.5 py-0.5 text-xs font-medium text-taupe dark:bg-ink-mid dark:text-parchment-dark">
      Coming soon
    </span>
  );
}

export const dynamic = "force-dynamic";

export default function Home() {
  // Railway sets these automatically on every deploy
  const name = process.env.MY_NAME ?? "nobody";
  const commit = process.env.RAILWAY_GIT_COMMIT_SHA?.slice(0, 7) ?? "not from GitHub";
  const environment = process.env.RAILWAY_ENVIRONMENT_NAME ?? "local";
  const renderedAt = new Date().toUTCString();

  const steps = [
    { title: "CLI deploy", text: "Uploaded code with railway up" },
    { title: "Variables", text: "Read MY_NAME from Railway" },
    { title: "Database", text: "Added Postgres + reference variable" },
    { title: "GitHub", text: "Auto-deploy on every git push" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-900 text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm">
          🚂 Live on Railway · {environment}
        </span>

        <h1 className="mt-8 text-5xl font-extrabold tracking-tight sm:text-7xl">
          Hello from{" "}
          <span className="bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
            {name}
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-white/70">
          My first Railway practice project, now deployed automatically from GitHub.
        </p>

        <div className="mt-14 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="text-sm text-white/50">Step {i + 1}</div>
              <div className="mt-1 text-lg font-semibold">✅ {step.title}</div>
              <div className="mt-2 text-sm text-white/70">{step.text}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 w-full rounded-2xl border border-white/10 bg-black/30 p-6 text-left font-mono text-sm">
          <div className="mb-3 text-white/50">{"// deployment info"}</div>
          <div>
            commit: <span className="text-yellow-300">{commit}</span>
          </div>
          <div>
            rendered: <span className="text-pink-300">{renderedAt}</span>
          </div>
        </div>
      </div>
    </main>
  );
}

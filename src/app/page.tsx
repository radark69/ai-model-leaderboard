import { getModels } from "@/lib/models";
import { CATEGORIES } from "@/lib/types";
import ProviderIcon from "@/components/ProviderIcon";

export default function Home() {
  const models = getModels();

  // ---- Top Models (by General ELO) ----
  const generalCategory = CATEGORIES.find(c => c.id === "general");
  const generalId = generalCategory?.id || CATEGORIES[0]?.id || "general";
  const topModels = models
    .filter(m => m.tiers[generalId] != null)
    .sort((a, b) => (b.tiers[generalId]?.score ?? 0) - (a.tiers[generalId]?.score ?? 0))
    .slice(0, 10)
    .map((m, index) => ({
      ...m,
      rank: index + 1,
      score: m.tiers[generalId]?.score ?? 0,
    }));
  const maxScore = topModels.length > 0 ? topModels[0].score : 1;

  // ---- Top Labs (group by provider, count models) ----
  const providerCounts: Record<string, number> = {};
  models.forEach(m => {
    providerCounts[m.provider] = (providerCounts[m.provider] || 0) + 1;
  });
  const topLabs = Object.entries(providerCounts)
    .map(([provider, count]) => ({ provider, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
  const totalModels = models.length;
  const maxCount = topLabs.length > 0 ? topLabs[0].count : 1;

  // ---- Top Apps (static data from screenshots) ----
  const apps = [
    { id: 1, name: "Cline", description: "Open source AI coding" },
    { id: 2, name: "Command Code", description: "AI coding agent that learns your taste" },
    { id: 3, name: "Poke", description: "AI assistant that lives in iMessage, Telegram, and SMS" },
    { id: 4, name: "Zo Computer", description: "Powerful AI in your personal cloud" },
    { id: 5, name: "Kilo Code", description: "AI coding agent for VS Code" },
    { id: 6, name: "opencode", description: "AI coding agent built for the terminal" },
    { id: 7, name: "Goblins", description: "Education AI app for tutoring" },
    { id: 8, name: "Hermes Agent", description: "Self-improving AI agent" },
    { id: 9, name: "Ditto", description: "Personalized AI matchmaking service" },
    { id: 10, name: "Adstart", description: "All your e-commerce data in one place" },
  ];

  // ---- Top Providers (reuse lab data) ----
  const topProviders = topLabs;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Row 1: Top Models + Top Labs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Models */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Models</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Share of AI Gateway volume across the top models.
          </p>
          <div className="space-y-3">
            {topModels.map((model) => (
              <div key={model.slug} className="flex items-center gap-3">
                <span className="text-zinc-500 text-sm w-6">{model.rank}</span>
                <span className="flex items-center gap-2 flex-1 min-w-0">
                  <ProviderIcon provider={model.provider} size={18} />
                  <span className="text-white text-sm truncate">
                    {model.name}
                  </span>
                </span>
                <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full"
                    style={{ width: `${(model.score / maxScore) * 100}%` }}
                  />
                </div>
                <span className="text-zinc-400 text-xs">{model.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Labs */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Labs</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Share of AI Gateway token volume across the top labs.
          </p>
          <div className="space-y-3">
            {topLabs.map((lab) => (
              <div key={lab.provider} className="flex items-center gap-3">
                <span className="flex items-center gap-2 w-24 shrink-0">
                  <ProviderIcon provider={lab.provider} size={16} />
                  <span className="text-zinc-500 text-sm truncate">
                    {lab.provider}
                  </span>
                </span>
                <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${(lab.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="text-zinc-400 text-xs">
                  {((lab.count / totalModels) * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-zinc-500">
            <span>Apr 17, 2026</span>
            <span>Jun 15, 2026</span>
          </div>
        </div>
      </div>

      {/* Row 2: Top Apps + Top Providers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Apps */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Apps</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Top opted-in applications by Al Gateway token volume this week.
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {apps.map((app) => (
              <div key={app.id} className="flex items-start gap-2">
                <span className="text-zinc-500 text-sm w-5 shrink-0">
                  {app.id}
                </span>
                <div>
                  <div className="text-white text-sm font-medium">{app.name}</div>
                  <div className="text-zinc-500 text-xs">{app.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Providers */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Providers</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Top AI providers by AI Gateway token volume this week.
          </p>
          <div className="space-y-2">
            {topProviders.map((provider, i) => (
              <div key={provider.provider} className="flex items-center gap-2 text-sm">
                <span className="text-zinc-500 w-5 shrink-0 text-right">{i + 1}</span>
                <ProviderIcon provider={provider.provider} size={16} />
                <span className="text-white">{provider.provider}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

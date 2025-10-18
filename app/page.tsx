import { StatusDisplay } from "@/components/status-display";
import { translations } from "@/lib/translation";

export default function Home() {
  const t = translations.en;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            {t.grainShopStatus}
          </h1>
          <p className="text-lg text-muted-foreground">{t.checkIfOpen}</p>
        </div>

        <StatusDisplay />

        <div className="text-center pt-4">
          <a
            href="/update"
            className="text-primary hover:underline font-semibold text-base"
          >
            {t.viewAdminPanel}
          </a>
        </div>
      </div>
    </main>
  );
}

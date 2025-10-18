"use client";

import { useEffect, useState } from "react";
import { StatusCard } from "./status-card";
import { LanguageToggle } from "./language-toggle";
import { type Language, translations } from "@/lib/translation";

interface ShopStatusData {
  date: string;
  status: "open" | "closed";
  reason: string;
}

interface StatusResponse {
  today: ShopStatusData;
  tomorrow: ShopStatusData;
}

export function StatusDisplay() {
  const [language, setLanguage] = useState<Language>("en");
  const [statuses, setStatuses] = useState<StatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = translations[language];

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch("/api/status");
        if (!response.ok) throw new Error("Failed to fetch status");
        const data = await response.json();
        setStatuses(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl font-semibold">{t.loading}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl font-semibold text-red-600">
          {t.error}: {error}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <LanguageToggle language={language} onLanguageChange={setLanguage} />
      </div>

      {statuses && (
        <div className="grid gap-6 md:grid-cols-2">
          <StatusCard
            day="today"
            status={statuses.today.status}
            reason={statuses.today.reason}
            language={language}
          />
          <StatusCard
            day="tomorrow"
            status={statuses.tomorrow.status}
            reason={statuses.tomorrow.reason}
            language={language}
          />
        </div>
      )}
    </div>
  );
}

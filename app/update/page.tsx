"use client";

import { useState } from "react";
import { UpdateForm } from "@/components/update-form";
import { translations } from "@/lib/translation";
import Link from "next/link";

export default function UpdatePage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const t = translations.en;

  const handleSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            {t.adminPanel}
          </h1>
          <p className="text-lg text-muted-foreground">{t.updateShopStatus}</p>
        </div>

        <div key={refreshKey} className="grid gap-6 md:grid-cols-2">
          <UpdateForm day="today" onSuccess={handleSuccess} />
          <UpdateForm day="tomorrow" onSuccess={handleSuccess} />
        </div>

        <div className="text-center">
          <Link href="/" className="text-primary hover:underline font-semibold">
            {t.viewCustomerPage}
          </Link>
        </div>
      </div>
    </main>
  );
}

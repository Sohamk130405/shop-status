"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { translations, type Language } from "@/lib/translation";

interface StatusCardProps {
  day: "today" | "tomorrow";
  status: "open" | "closed";
  reason?: string;
  language: Language;
}

export function StatusCard({ day, status, reason, language }: StatusCardProps) {
  const isOpen = status === "open";
  const bgColor = isOpen
    ? "bg-green-50 dark:bg-green-950"
    : "bg-red-50 dark:bg-red-950";
  const textColor = isOpen
    ? "text-green-700 dark:text-green-300"
    : "text-red-700 dark:text-red-300";
  const borderColor = isOpen
    ? "border-green-200 dark:border-green-800"
    : "border-red-200 dark:border-red-800";
  const t = translations[language];

  return (
    <Card className={`${bgColor} border-2 ${borderColor}`}>
      <CardHeader>
        <CardTitle className={`text-2xl font-bold ${textColor}`}>
          {day === "today" ? t.today : t.tomorrow}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className={`text-5xl font-bold ${textColor}`}>
          {isOpen ? t.open : t.closed}
        </div>
        {reason && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-muted-foreground">
              {t.reason}:
            </p>
            <p className="text-lg">{reason}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

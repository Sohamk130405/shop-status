"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { translations, type Language } from "@/lib/translation";

interface UpdateFormProps {
  day: "today" | "tomorrow";
  onSuccess?: () => void;
}

const reasonOptions = [
  "regularHours",
  "holiday",
  "maintenance",
  "stockShortage",
  "specialEvent",
  "weather",
  "other",
] as const;

export function UpdateForm({ day, onSuccess }: UpdateFormProps) {
  const [language] = useState<Language>("en");
  const [status, setStatus] = useState<"open" | "closed">("open");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const date = new Date();
      if (day === "tomorrow") {
        date.setDate(date.getDate() + 1);
      }
      date.setHours(0, 0, 0, 0);

      const response = await fetch("/api/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: date.toISOString(),
          status,
          reason: status === "closed" ? reason : "",
        }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      setMessage({ type: "success", text: t.statusUpdatedSuccessfully });
      setReason("");
      onSuccess?.();
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : t.failedToUpdateStatus,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          {day === "today" ? t.today : t.tomorrow}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-base font-semibold">{t.status}</Label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="open"
                  checked={status === "open"}
                  onChange={(e) =>
                    setStatus(e.target.value as "open" | "closed")
                  }
                  className="w-4 h-4"
                />
                <span className="text-lg font-semibold text-green-600">
                  {t.open}
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="closed"
                  checked={status === "closed"}
                  onChange={(e) =>
                    setStatus(e.target.value as "open" | "closed")
                  }
                  className="w-4 h-4"
                />
                <span className="text-lg font-semibold text-red-600">
                  {t.closed}
                </span>
              </label>
            </div>
          </div>

          {status === "closed" && (
            <div className="space-y-2">
              <Label
                htmlFor={`reason-${day}`}
                className="text-base font-semibold"
              >
                {t.reason}
              </Label>
              <select
                id={`reason-${day}`}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
              >
                <option value="">{t.selectReason}</option>
                {reasonOptions.map((opt) => (
                  <option key={opt} value={translations[language][opt]}>
                    {translations[language][opt]}
                  </option>
                ))}
              </select>
              <Input
                type="text"
                placeholder={t.enterCustomReason}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="text-base"
              />
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full text-base font-semibold py-6"
          >
            {loading ? t.updating : t.updateStatus}
          </Button>

          {message && (
            <div
              className={`p-3 rounded-md text-sm font-medium ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
              }`}
            >
              {message.text}
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

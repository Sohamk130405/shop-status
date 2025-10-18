"use client";

import { Button } from "@/components/ui/button";

interface LanguageToggleProps {
  language: "en" | "mr";
  onLanguageChange: (lang: "en" | "mr") => void;
}

export function LanguageToggle({
  language,
  onLanguageChange,
}: LanguageToggleProps) {
  return (
    <div className="flex gap-2">
      <Button
        variant={language === "en" ? "default" : "outline"}
        onClick={() => onLanguageChange("en")}
        className="text-lg font-semibold"
      >
        English
      </Button>
      <Button
        variant={language === "mr" ? "default" : "outline"}
        onClick={() => onLanguageChange("mr")}
        className="text-lg font-semibold"
      >
        मराठी
      </Button>
    </div>
  );
}

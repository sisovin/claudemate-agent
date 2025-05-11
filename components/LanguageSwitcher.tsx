"use client";

import { useLanguage } from "@/app/providers/LanguageProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/ui/button";

type LanguageOption = {
  code: "en" | "km";
  name: string;
  flag: string;
};

const languages: LanguageOption[] = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "km", name: "ខ្មែរ", flag: "🇰🇭" },
];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Get current language object
  const currentLanguage =
    languages.find((l) => l.code === language) || languages[0];

  const handleLanguageChange = (langOption: LanguageOption) => {
    setLanguage(langOption.code);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={isDesktop ? "default" : "icon"}
          className="h-9 w-9 md:w-auto md:h-10 rounded-full px-2 md:px-3"
        >
          <span className="text-base">{currentLanguage.flag}</span>
          {isDesktop && (
            <span className="ml-2">{currentLanguage.code.toUpperCase()}</span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language)}
            className="cursor-pointer flex items-center gap-2"
          >
            <span>{language.flag}</span>
            <span>{language.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

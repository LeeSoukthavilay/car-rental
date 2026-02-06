import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "./language-switcher";

export async function Navbar() {
  const t = await getTranslations("Navigation");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Car className="h-6 w-6 text-primary" />
          <span>DriveX</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">
            {t("home")}
          </Link>
          <Link href="/cars" className="transition-colors hover:text-primary">
            {t("cars")}
          </Link>
          <Link href="/about" className="transition-colors hover:text-primary">
            {t("about")}
          </Link>
          <Link href="/contact" className="transition-colors hover:text-primary">
            {t("contact")}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" className="hidden sm:flex">
            {t("signIn")}
          </Button>
          <Button size="sm">Get Started</Button>
        </div>
      </div>
    </header>
  );
}

import { redirect } from "next/navigation";
import { CategoryManager } from "@/components/management/CategoryManager";
import { getServerLanguage } from "@/lib/i18n/server";
import { TRANSLATIONS } from "@/lib/i18n/translations";
import { getCurrentUser } from "@/lib/supabase/server";
import { getCategories } from "@/services/category.service";

export default async function KategoriPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [categories, lang] = await Promise.all([
    getCategories(user.id),
    getServerLanguage(),
  ]);
  const t = TRANSLATIONS[lang];

  return (
    <div className="mx-auto max-w-360 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {t.categoriesEyebrow}
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.categoriesTitle}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          {t.categoriesSubtitle}
        </p>
      </div>
      <CategoryManager categories={categories} />
    </div>
  );
}

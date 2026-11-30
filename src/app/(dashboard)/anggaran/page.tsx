import { redirect } from "next/navigation";
import { BudgetManager } from "@/components/management/BudgetManager";
import { getServerLanguage } from "@/lib/i18n/server";
import { TRANSLATIONS } from "@/lib/i18n/translations";
import { getCurrentUser } from "@/lib/supabase/server";
import { getBudgetProgress } from "@/services/budget.service";

type SearchParams = Record<string, string | string[] | undefined>;

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function getMonth(value: string | string[] | undefined) {
  const month = Array.isArray(value) ? value[0] : value;
  return month && /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? month : currentMonth();
}

export default async function AnggaranPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const bulan = getMonth(params.bulan);

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [overview, lang] = await Promise.all([
    getBudgetProgress(user.id, bulan),
    getServerLanguage(),
  ]);
  const t = TRANSLATIONS[lang];

  return (
    <div className="mx-auto max-w-360 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {t.budgetEyebrow}
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.budgetTitle}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          {t.budgetSubtitle}
        </p>
      </div>
      <BudgetManager bulan={bulan} {...overview} />
    </div>
  );
}

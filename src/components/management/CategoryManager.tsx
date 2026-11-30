"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNotification } from "@/components/providers/NotificationProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Baby,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Car,
  CircleEllipsis,
  Clapperboard,
  Coffee,
  CreditCard,
  Dumbbell,
  Fuel,
  Gamepad2,
  Gift,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  Landmark,
  Music,
  Palette,
  PawPrint,
  Pencil,
  Plane,
  Plus,
  Shirt,
  ShoppingBag,
  Smartphone,
  Tags,
  Trash2,
  TrendingUp,
  Utensils,
  Wallet,
  Wifi,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  deleteCategoryAction,
  saveCategoryAction,
} from "@/actions/category";
import {
  categorySchema,
  type CategoryInput,
} from "@/lib/validations/management";
import type { Category } from "@/types";

const icons: Record<string, LucideIcon> = {
  utensils: Utensils,
  coffee: Coffee,
  car: Car,
  fuel: Fuel,
  plane: Plane,
  "shopping-bag": ShoppingBag,
  shirt: Shirt,
  clapperboard: Clapperboard,
  gamepad: Gamepad2,
  music: Music,
  wallet: Wallet,
  landmark: Landmark,
  "trending-up": TrendingUp,
  "credit-card": CreditCard,
  home: Home,
  zap: Zap,
  wifi: Wifi,
  smartphone: Smartphone,
  health: HeartPulse,
  dumbbell: Dumbbell,
  work: BriefcaseBusiness,
  education: GraduationCap,
  "book-open": BookOpen,
  gift: Gift,
  "heart-handshake": HeartHandshake,
  "paw-print": PawPrint,
  baby: Baby,
  wrench: Wrench,
  camera: Camera,
  "circle-ellipsis": CircleEllipsis,
};

const iconOptions = [
  { name: "utensils", label: "Makanan" },
  { name: "coffee", label: "Kopi & Jajan" },
  { name: "car", label: "Transportasi" },
  { name: "fuel", label: "Bensin / BBM" },
  { name: "plane", label: "Travel & Liburan" },
  { name: "shopping-bag", label: "Belanja" },
  { name: "shirt", label: "Pakaian" },
  { name: "clapperboard", label: "Hiburan" },
  { name: "gamepad", label: "Game" },
  { name: "music", label: "Musik" },
  { name: "wallet", label: "Keuangan / Gaji" },
  { name: "landmark", label: "Bank & Tabungan" },
  { name: "trending-up", label: "Investasi" },
  { name: "credit-card", label: "Cicilan & Kartu" },
  { name: "home", label: "Rumah & Kost" },
  { name: "zap", label: "Listrik & Tagihan" },
  { name: "wifi", label: "Internet & WiFi" },
  { name: "smartphone", label: "HP & Pulsa" },
  { name: "health", label: "Kesehatan" },
  { name: "dumbbell", label: "Olahraga & Gym" },
  { name: "work", label: "Pekerjaan" },
  { name: "education", label: "Pendidikan" },
  { name: "book-open", label: "Buku & Kursus" },
  { name: "gift", label: "Hadiah" },
  { name: "heart-handshake", label: "Donasi & Amal" },
  { name: "paw-print", label: "Hewan Peliharaan" },
  { name: "baby", label: "Keluarga & Anak" },
  { name: "wrench", label: "Perbaikan & Servis" },
  { name: "camera", label: "Hobi & Foto" },
  { name: "circle-ellipsis", label: "Lainnya" },
];
const iconLabels = Object.fromEntries(iconOptions.map((option) => [option.name, option.label]));

const presetColors = [
  { hex: "#552CB8", label: "Ungu CFlow" },
  { hex: "#7C3AED", label: "Violet" },
  { hex: "#EC4899", label: "Pink" },
  { hex: "#F43F5E", label: "Rose" },
  { hex: "#EF4444", label: "Merah" },
  { hex: "#F97316", label: "Oranye" },
  { hex: "#F59E0B", label: "Kuning Amber" },
  { hex: "#10B981", label: "Hijau Emerald" },
  { hex: "#14B8A6", label: "Teal" },
  { hex: "#06B6D4", label: "Cyan" },
  { hex: "#3B82F6", label: "Biru" },
  { hex: "#64748B", label: "Abu Slate" },
];

const inputClassName =
  "mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-focus/25";

function CategoryForm({
  category,
  onCancel,
  onSaved,
}: {
  category?: Category | null;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const { t } = useLanguage();
  const [serverError, setServerError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: category
      ? {
          id: category.id,
          nama: category.nama,
          tipe: category.tipe,
          ikon: category.ikon,
          warna: category.warna.toUpperCase(),
        }
      : { nama: "", tipe: "keluar", ikon: "circle-ellipsis", warna: "#552CB8" },
  });
  const selectedColor = form.watch("warna") || "#552CB8";
  const selectedIcon = form.watch("ikon");
  const typedName = form.watch("nama")?.trim();
  const PreviewIcon = icons[selectedIcon] ?? CircleEllipsis;
  const safeHex = /^#[0-9A-Fa-f]{6}$/.test(selectedColor) ? selectedColor : "#552CB8";

  function submit(values: CategoryInput) {
    setServerError(undefined);
    startTransition(async () => {
      const result = await saveCategoryAction(values);
      if (result.success) onSaved();
      else setServerError(result.error ?? "Kategori gagal disimpan.");
    });
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
      <label className="block text-sm font-medium text-foreground-soft">
        {t.categoryNameLabel}
        <input {...form.register("nama")} maxLength={60} className={inputClassName} placeholder={t.categoryNamePlaceholder} />
        {form.formState.errors.nama && <span className="mt-1 block text-xs text-danger">{form.formState.errors.nama.message}</span>}
      </label>

      <label className="block text-sm font-medium text-foreground-soft">
        {t.categoryTypeLabel}
        <select {...form.register("tipe")} className={inputClassName}>
          <option value="keluar">{t.expense}</option>
          <option value="masuk">{t.income}</option>
        </select>
      </label>

      <fieldset>
        <div className="flex items-center justify-between">
          <legend className="text-sm font-medium text-foreground-soft">{t.categoryIconLabel}</legend>
          <span className="text-xs text-muted">{iconLabels[selectedIcon] ?? "Lainnya"}</span>
        </div>
        <div className="mt-2 grid max-h-40 grid-cols-6 gap-2 overflow-y-auto pr-1 sm:grid-cols-8">
          {iconOptions.map(({ name, label }) => {
            const Icon = icons[name];
            return (
              <button
                key={name}
                type="button"
                title={label}
                aria-label={`Pilih ikon ${label}`}
                aria-pressed={selectedIcon === name}
                onClick={() => form.setValue("ikon", name, { shouldValidate: true })}
                className={`grid size-10 place-items-center rounded-xl border transition ${
                  selectedIcon === name
                    ? "border-primary bg-primary-soft text-primary shadow-2xs"
                    : "border-border text-muted hover:border-primary/40 hover:bg-surface-alt hover:text-foreground"
                }`}
              >
                <Icon size={17} />
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-foreground-soft">{t.categoryColorLabel}</legend>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {presetColors.map(({ hex, label }) => {
            const isSelected = selectedColor.toLowerCase() === hex.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                title={label}
                aria-label={`Pilih warna ${label}`}
                aria-pressed={isSelected}
                onClick={() => form.setValue("warna", hex, { shouldValidate: true })}
                className={`size-8.5 rounded-xl border border-black/10 transition active:scale-95 ${
                  isSelected ? "ring-2 ring-focus ring-offset-2 ring-offset-surface scale-105" : "hover:scale-105"
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>

        {/* Custom Color Picker + HEX Input */}
        <div className="mt-3 flex items-center gap-2.5">
          <label
            className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface-alt/80 px-3 text-xs font-semibold text-foreground-soft transition hover:border-primary/50 hover:text-primary"
            title="Pilih warna bebas sesuai keinginan"
          >
            <span
              className="grid size-5 place-items-center rounded-md border border-black/15 text-white shadow-2xs"
              style={{ backgroundColor: safeHex }}
            >
              <Palette size={12} />
            </span>
            <span>{t.pickCustomColor}</span>
            <input
              type="color"
              value={safeHex}
              onChange={(event) =>
                form.setValue("warna", event.target.value.toUpperCase(), {
                  shouldValidate: true,
                })
              }
              className="sr-only"
              aria-label="Pilih warna khusus"
            />
          </label>

          <input
            type="text"
            value={selectedColor}
            maxLength={7}
            onChange={(event) => {
              let val = event.target.value.toUpperCase();
              if (val && !val.startsWith("#")) val = `#${val}`;
              form.setValue("warna", val, { shouldValidate: true });
            }}
            aria-label="Kode warna hex"
            placeholder="#552CB8"
            className="h-10 w-28 rounded-xl border border-border bg-surface px-3 text-xs font-mono font-semibold uppercase text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        {form.formState.errors.warna && (
          <span className="mt-1 block text-xs text-danger">
            {form.formState.errors.warna.message}
          </span>
        )}
      </fieldset>

      <div className="flex items-center gap-3 rounded-2xl border border-border-soft bg-surface-alt/70 px-3.5 py-2.5">
        <span
          className="grid size-9 place-items-center rounded-xl"
          style={{
            color: safeHex,
            backgroundColor: `color-mix(in srgb, ${safeHex} 16%, var(--surface))`,
          }}
        >
          <PreviewIcon size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground-soft">
            {typedName || t.categoryPreviewPlaceholder}
          </p>
          <p className="text-[11px] text-muted">
            {iconLabels[selectedIcon] ?? "Lainnya"} · {safeHex}
          </p>
        </div>
      </div>

      {serverError && <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2.5 text-sm text-danger">{serverError}</p>}
      <div className="flex justify-end gap-2 border-t border-border-soft pt-4">
        <button type="button" onClick={onCancel} className="h-11 rounded-lg px-4 text-sm font-medium text-muted hover:bg-surface-alt">{t.cancel}</button>
        <button type="submit" disabled={isPending} className="h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary hover:bg-primary-hover disabled:opacity-60">
          {isPending ? t.saving : category ? t.saveChanges : t.addCategory}
        </button>
      </div>
    </form>
  );
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const { t } = useLanguage();
  const { confirm, toast } = useNotification();
  const [editing, setEditing] = useState<Category | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const expense = categories.filter((category) => category.tipe === "keluar");
  const income = categories.filter((category) => category.tipe === "masuk");

  useEffect(() => {
    if (!modalOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  function openCreate() {
    setEditing(null);
    setFeedback(undefined);
    setModalOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setFeedback(undefined);
    setModalOpen(true);
  }

  async function remove(category: Category) {
    const ok = await confirm({
      title: "Hapus Kategori",
      message: `Apakah Anda yakin ingin menghapus kategori "${category.nama}"? Kategori yang sudah memiliki transaksi tidak dapat dihapus.`,
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    setFeedback(undefined);
    startTransition(async () => {
      const result = await deleteCategoryAction(category.id);
      if (result.success) {
        toast.success(`Kategori "${category.nama}" berhasil dihapus.`);
        router.refresh();
      } else {
        const msg = result.error ?? "Kategori gagal dihapus.";
        setFeedback(msg);
        toast.error(msg);
      }
    });
  }

  function renderGroup(title: string, items: Category[]) {
    return (
      <section className="overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-xs">
        <div className="flex items-center justify-between border-b border-border-soft px-4 py-3.5 sm:px-5">
          <h2 className="text-sm font-semibold text-foreground-soft">{title}</h2>
          <span className="text-xs tabular-nums text-muted">{items.length}</span>
        </div>
        {items.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">Belum ada kategori.</p>
        ) : (
          <ul className="divide-y divide-border-soft">
            {items.map((category) => {
              const Icon = icons[category.ikon] ?? CircleEllipsis;
              return (
                <li key={category.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg" style={{ color: category.warna, backgroundColor: `color-mix(in srgb, ${category.warna} 15%, var(--surface))` }}>
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground-soft">{category.nama}</span>
                  <span className="hidden text-xs text-muted sm:block">{iconLabels[category.ikon] ?? "Ikon kategori"}</span>
                  <button type="button" onClick={() => openEdit(category)} aria-label={`Ubah ${category.nama}`} title="Ubah kategori" className="grid size-11 place-items-center rounded-lg text-muted hover:bg-primary-soft hover:text-primary">
                    <Pencil size={16} />
                  </button>
                  <button type="button" onClick={() => remove(category)} disabled={isPending} aria-label={`Hapus ${category.nama}`} title="Hapus kategori" className="grid size-11 place-items-center rounded-lg text-expense hover:bg-expense-soft hover:text-expense-text disabled:opacity-50">
                    <Trash2 size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border/80 bg-surface px-5 py-3.5 shadow-xs">
        <p className="text-xs sm:text-sm text-muted">
          {t.categoriesToolbarHint}
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="flex h-10.5 items-center gap-2 rounded-xl bg-primary px-4 text-xs sm:text-sm font-semibold text-on-primary shadow-sm transition hover:bg-primary-hover active:scale-95"
        >
          <Plus size={16} strokeWidth={2.4} /> {t.addCategory}
        </button>
      </div>
      {feedback && <p role="status" className={`rounded-lg px-4 py-3 text-sm ${feedback === "Kategori dihapus." ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`}>{feedback}</p>}
      <div className="grid gap-5 xl:grid-cols-2">
        {renderGroup(t.expense, expense)}
        {renderGroup(t.income, income)}
      </div>
      {modalOpen && (
        <div className="fixed inset-0 z-60 flex items-end justify-center bg-foreground/50 sm:items-center sm:p-5">
          <section role="dialog" aria-modal="true" aria-labelledby="category-modal-title" className="max-h-[92vh] w-full max-w-140 overflow-y-auto rounded-t-3xl border border-border bg-white/95 dark:bg-[#161032]/95 p-5 shadow-2xl sm:rounded-3xl sm:p-6">
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary-soft text-primary-strong"><Tags size={18} /></span>
                <div>
                  <h2 id="category-modal-title" className="text-lg font-semibold text-foreground">{editing ? t.editCategory : t.addCategory}</h2>
                  <p className="mt-1 text-sm text-muted">{t.categoryModalSubtitle}</p>
                </div>
              </div>
              <button type="button" aria-label={t.close} onClick={() => setModalOpen(false)} className="grid size-11 place-items-center rounded-lg text-muted hover:bg-surface-alt"><X size={18} /></button>
            </div>
            <CategoryForm
              category={editing}
              onCancel={() => setModalOpen(false)}
              onSaved={() => {
                setModalOpen(false);
                toast.success(
                  editing ? "Kategori berhasil diperbarui." : "Kategori baru berhasil ditambahkan.",
                );
                router.refresh();
              }}
            />
          </section>
        </div>
      )}
    </div>
  );
}
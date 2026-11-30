"use client";

import { useState, useTransition, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ImagePlus, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { DatePicker } from "@/components/ui/DatePicker";
import type { Category, Transaction } from "@/types";
import {
  transactionSchema,
  type TransactionInput,
} from "@/lib/validations/transaction";
import type { TransactionActionResult } from "@/actions/transaction";

type TransactionFormProps = {
  categories: Category[];
  transaction?: Transaction | null;
  onSave: (values: TransactionInput) => Promise<TransactionActionResult>;
  onCancel: () => void;
  onSuccess: () => void;
};

const fieldClassName =
  "mt-1.5 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:bg-surface-alt";

const QUICK_NOMINAL_STEPS = [
  { amount: 1_000, label: "+1.000" },
  { amount: 10_000, label: "+10.000" },
  { amount: 100_000, label: "+100.000" },
  { amount: 1_000_000, label: "+1.000.000" },
] as const;

export function TransactionForm({
  categories,
  transaction,
  onSave,
  onCancel,
  onSuccess,
}: TransactionFormProps) {
  const { t } = useLanguage();
  const [serverError, setServerError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const [buktiPreview, setBuktiPreview] = useState<string | null>(
    transaction?.bukti_url ?? null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: transaction
      ? {
          id: transaction.id,
          keterangan: transaction.keterangan,
          tipe: transaction.tipe,
          category_id: transaction.category_id,
          tanggal: transaction.tanggal,
          nominal: transaction.nominal,
          bukti_url: transaction.bukti_url ?? null,
        }
      : {
          keterangan: "",
          tipe: "keluar",
          category_id: "",
          tanggal: new Date().toISOString().slice(0, 10),
          nominal: undefined,
          bukti_url: null,
        },
  });

  const selectedType = form.watch("tipe");
  const currentNominal = form.watch("nominal");
  const safeNominal =
    typeof currentNominal === "number" && Number.isFinite(currentNominal) && currentNominal > 0
      ? currentNominal
      : 0;
  const availableCategories = categories.filter(
    (category) => category.tipe === selectedType,
  );

  function addQuickNominal(delta: number) {
    const next = Math.min(Number.MAX_SAFE_INTEGER, safeNominal + delta);
    form.setValue("nominal", next, { shouldValidate: true, shouldDirty: true });
  }

  function resetNominal() {
    form.setValue("nominal", undefined as unknown as number, {
      shouldValidate: false,
      shouldDirty: true,
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setServerError("File harus berupa gambar (JPG, PNG, WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Compress & resize image to max 900px dimension
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        const maxDimension = 900;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.8);
          setBuktiPreview(compressedDataUrl);
          form.setValue("bukti_url", compressedDataUrl);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveBukti() {
    setBuktiPreview(null);
    form.setValue("bukti_url", null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function submit(values: TransactionInput) {
    setServerError(undefined);
    startTransition(async () => {
      const result = await onSave(values);
      if (result.success) {
        onSuccess();
      } else {
        setServerError(result.error ?? "Transaksi gagal disimpan.");
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
      <label className="block text-sm font-medium text-foreground-soft">
        {t.colDescription}
        <input
          {...form.register("keterangan")}
          className={fieldClassName}
          placeholder={t.txDescriptionPlaceholder}
          maxLength={160}
        />
        {form.formState.errors.keterangan && (
          <span className="mt-1 block text-xs text-danger">
            {form.formState.errors.keterangan.message}
          </span>
        )}
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-foreground-soft">
          {t.txTypeLabel}
          <select
            {...form.register("tipe", {
              onChange: () => form.setValue("category_id", "", { shouldValidate: true }),
            })}
            className={fieldClassName}
          >
            <option value="keluar">{t.txExpenseOption}</option>
            <option value="masuk">{t.txIncomeOption}</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-foreground-soft">
          {t.colCategory}
          <select
            {...form.register("category_id")}
            className={fieldClassName}
            disabled={availableCategories.length === 0}
          >
            <option value="">{t.selectCategory}</option>
            {availableCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.nama}
              </option>
            ))}
          </select>
          {form.formState.errors.category_id && (
            <span className="mt-1 block text-xs text-danger">
              {form.formState.errors.category_id.message}
            </span>
          )}
          {categories.length > 0 && availableCategories.length === 0 && (
            <span className="mt-1 block text-xs text-danger">
              {t.noCategoryForType}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="block text-sm font-medium text-foreground-soft">
          <span>{t.colDate}</span>
          <DatePicker
            value={form.watch("tanggal")}
            onChange={(val) => form.setValue("tanggal", val, { shouldValidate: true })}
          />
          {form.formState.errors.tanggal && (
            <span className="mt-1 block text-xs text-danger">
              {form.formState.errors.tanggal.message}
            </span>
          )}
        </div>
        <div className="block text-sm font-medium text-foreground-soft">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="transaction-nominal-input">{t.nominalRp}</label>
            {safeNominal > 0 && (
              <span className="text-xs font-semibold tabular-nums text-primary">
                Rp {safeNominal.toLocaleString("id-ID")}
              </span>
            )}
          </div>
          <input
            id="transaction-nominal-input"
            type="text"
            inputMode="numeric"
            value={safeNominal > 0 ? safeNominal.toLocaleString("id-ID") : ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              if (!digits) {
                resetNominal();
                return;
              }
              const parsed = Number(digits);
              if (Number.isSafeInteger(parsed)) {
                form.setValue("nominal", parsed, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }
            }}
            className={`${fieldClassName} tabular-nums font-medium`}
            placeholder="0"
          />
          {form.formState.errors.nominal && (
            <span className="mt-1 block text-xs text-danger">
              {form.formState.errors.nominal.message}
            </span>
          )}
        </div>
      </div>

      {/* Quick-Add Nominal Buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] font-medium text-muted">
          {t.quickAdd}
        </span>
        {QUICK_NOMINAL_STEPS.map((item) => (
          <button
            key={item.amount}
            type="button"
            onClick={() => addQuickNominal(item.amount)}
            className="rounded-lg border border-border bg-surface-alt/80 px-2.5 py-1 text-xs font-semibold tabular-nums text-foreground-soft transition hover:border-primary/50 hover:bg-primary-soft hover:text-primary active:scale-95"
          >
            {item.label}
          </button>
        ))}
        {safeNominal > 0 && (
          <button
            type="button"
            onClick={resetNominal}
            className="ml-auto rounded-lg px-2 py-1 text-[11px] font-semibold text-muted transition hover:bg-danger-soft hover:text-danger"
          >
            {t.reset}
          </button>
        )}
      </div>

      {/* Bukti Transaksi (Struk / Nota / Transfer) Upload Section */}
      <div className="space-y-1.5 pt-1">
        <span className="block text-sm font-medium text-foreground-soft">
          {t.txReceiptLabel}
        </span>

        {buktiPreview ? (
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-alt p-3">
            <div className="flex items-center gap-3">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={buktiPreview}
                  alt={t.txReceiptAttached}
                  className="size-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground">
                  {t.txReceiptAttached}
                </p>
                <p className="text-[11px] text-muted">
                  {t.txReceiptReady}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRemoveBukti}
                className="grid size-9 place-items-center rounded-xl bg-danger-soft text-danger hover:bg-danger/20 transition"
                title={t.deleteLabel}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border py-4 px-3 text-center transition hover:border-primary/50 hover:bg-surface-alt"
          >
            <span className="grid size-9 place-items-center rounded-full bg-primary-soft text-primary mb-1.5">
              <ImagePlus size={18} />
            </span>
            <p className="text-xs font-medium text-foreground-soft">
              {t.txReceiptUploadPrompt}
            </p>
            <p className="text-[11px] text-muted">
              {t.txReceiptFormats}
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-xl border border-danger bg-danger-soft px-3.5 py-2.5 text-xs sm:text-sm text-danger"
        >
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-2 border-t border-border-soft pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-xl px-4 text-sm font-medium text-muted hover:bg-surface-alt transition"
        >
          {t.cancel}
        </button>
        <button
          type="submit"
          disabled={isPending || categories.length === 0}
          className="h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? t.saving : transaction ? t.saveChanges : t.saveTransaction}
        </button>
      </div>
    </form>
  );
}

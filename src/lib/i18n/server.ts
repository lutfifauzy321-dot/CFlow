import { cookies } from "next/headers";
import {
  isValidLanguage,
  LANGUAGE_COOKIE_NAME,
  type LanguageCode,
} from "@/lib/i18n/translations";

export async function getServerLanguage(): Promise<LanguageCode> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(LANGUAGE_COOKIE_NAME)?.value;
    if (isValidLanguage(raw)) return raw;
  } catch {
    // Fallback when called outside request context
  }
  return "id";
}

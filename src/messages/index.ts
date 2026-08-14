import "server-only";
import type { Locale } from "@/lib/i18n-config";

const loaders = {
  en: () => import("./en").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
};

export type Messages = Awaited<ReturnType<(typeof loaders)["en"]>>;

export async function getMessages(locale: Locale): Promise<Messages> {
  return loaders[locale]();
}

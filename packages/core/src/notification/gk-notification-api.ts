import {
  getTopNotificationProvider,
  type GkNotificationHandle,
  type GkNotificationOptions,
  type GkNotificationProvider,
} from "./gk-notification-provider.js";
import "./gk-notification-provider.js";
import type { GkNotificationType } from "./gk-notification.js";

/** The top registered provider, or a new one appended to `document.body`. */
function ensureProvider(): GkNotificationProvider {
  const existing = getTopNotificationProvider();
  if (existing) return existing;
  if (typeof document === "undefined") {
    throw new Error("gkNotification can only be used in a browser.");
  }
  const provider = document.createElement(
    "gk-notification-provider",
  ) as GkNotificationProvider;
  provider.setAttribute("data-gk-auto", "");
  document.body.appendChild(provider);
  return provider;
}

function normalize(
  input: GkNotificationOptions | string | undefined,
): GkNotificationOptions {
  if (typeof input === "string") return { message: input };
  return input ?? {};
}

function open(
  input?: GkNotificationOptions | string,
  type?: GkNotificationType,
): GkNotificationHandle {
  const options = normalize(input);
  return ensureProvider().open({
    ...options,
    type: type ?? options.type,
    closable: options.closable ?? true,
  });
}

export const gkNotification = {
  open(options?: GkNotificationOptions | string) {
    return open(options);
  },
  info(options?: GkNotificationOptions | string) {
    return open(options, "info");
  },
  success(options?: GkNotificationOptions | string) {
    return open(options, "success");
  },
  warning(options?: GkNotificationOptions | string) {
    return open(options, "warning");
  },
  danger(options?: GkNotificationOptions | string) {
    return open(options, "danger");
  },
  /** Close everything on the active provider. Never creates a provider. */
  closeAll() {
    getTopNotificationProvider()?.closeAll();
  },
};

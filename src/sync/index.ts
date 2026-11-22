import { AUTOMATIONS_RESOURCE } from "./automations.js";
import { EMAILS_RESOURCE } from "./emails.js";
import { IMAGES_RESOURCE } from "./images.js";
import { NEWSLETTER_RESOURCE } from "./newsletter.js";
import { SNIPPETS_RESOURCE } from "./snippets.js";

export { AUTOMATIONS_RESOURCE } from "./automations.js";
export { LOCAL_EMAILS_RESOURCE, REMOTE_EMAILS_RESOURCE } from "./emails.js";
export { IMAGES_RESOURCE } from "./images.js";
export {
  LOCAL_NEWSLETTER_RESOURCE,
  NEWSLETTER_RESOURCE,
} from "./newsletter.js";
export { SNIPPETS_RESOURCE } from "./snippets.js";
export type { Configuration } from "./types.js";

export const RESOURCES = [
  AUTOMATIONS_RESOURCE,
  EMAILS_RESOURCE,
  IMAGES_RESOURCE,
  NEWSLETTER_RESOURCE,
  SNIPPETS_RESOURCE,
];

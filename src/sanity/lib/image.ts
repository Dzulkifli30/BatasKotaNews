import { createImageUrlBuilder } from "@sanity/image-url";
import { hasSanityConfig } from "./client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const builder = hasSanityConfig && projectId && dataset ? createImageUrlBuilder({ projectId, dataset }) : null;

export function urlForImage(source: unknown) {
  return builder && source ? builder.image(source).auto("format") : null;
}

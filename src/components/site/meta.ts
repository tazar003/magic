import { Meta as OnceMeta } from "@once-ui-system/core";
import { baseURL } from "@/resources";

export const Meta = (title: string, description: string, path: string, ogTitle: string) =>
  OnceMeta.generate({
    title,
    description,
    baseURL,
    path,
    image: `/api/og/generate?title=${encodeURIComponent(ogTitle)}`,
  });

import { baseURL, routes as routesConfig } from "@/resources";

export default async function sitemap() {
  const today = new Date().toISOString().split("T")[0];
  return Object.keys(routesConfig)
    .filter((route) => routesConfig[route as keyof typeof routesConfig])
    .map((route) => ({
      url: `${baseURL}${route !== "/" ? route : ""}`,
      lastModified: today,
    }));
}

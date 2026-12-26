import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
        ],
        allow: ["/", "/llms.txt"],
        disallow: "/api/",
      },
    ],
    sitemap: "https://mechronengineers.com/sitemap.xml",
    host: "https://mechronengineers.com",
  };
}

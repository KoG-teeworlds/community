// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightBlog from "starlight-blog";
import starlightLinksValidator from "starlight-links-validator";

// https://astro.build/config
export default defineConfig({
  site: "https://community.kog.tw",
  base: "/",
  redirects: {
    "/community/governance": "/community/about/",
    "/community/project_charter": "/community/about/",
    "/community/voting": "/community/decisions/",
    "/blog/community-documentation": "/blog/",
    "/agreements/terms-of-service": "/community/about/",
    "/information/registration": "/community/about/",
    "/ru/information/registration": "/community/about/",
  },
  integrations: [
    starlight({
      title: "KoG Community",
      description:
        "Everything about the King of Gores community, the project and its history, in the open on GitHub.",
      customCss: ["./src/styles/fonts.css", "./src/styles/custom.css"],
      favicon: "/tee_light.svg",
      logo: {
        dark: "./src/assets/brand/tee_light.svg",
        light: "./src/assets/brand/tee_dark.svg",
        alt: "King of Gores",
      },
      social: [
        { icon: "discord", label: "Discord", href: "https://discord.kog.tw" },
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/KoG-teeworlds/community",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/KoG-teeworlds/community/edit/main/",
      },
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        ru: { label: "Русский" },
        tr: { label: "Türkçe" },
      },
      sidebar: [
        {
          label: "Start",
          items: [{ slug: "community/about" }, { slug: "projects/overview" }],
        },
        {
          label: "Play",
          items: [
            { slug: "information/rules" },
            { slug: "information/roles" },
            { slug: "information/faq" },
            { slug: "guides/mapping" },
          ],
        },
        {
          label: "Project",
          items: [
            { slug: "changelog" },
            { slug: "community/decisions" },
            { slug: "community/roadmap" },
          ],
        },
        {
          label: "Press and legal",
          items: [
            { slug: "community/press-kit" },
            { slug: "agreements/code-of-conduct" },
            { slug: "agreements/privacy" },
          ],
        },
      ],
      head: [
        {
          tag: "link",
          attrs: {
            rel: "preload",
            href: "/fonts/saira-latin-wght-normal.woff2",
            as: "font",
            type: "font/woff2",
            crossorigin: "",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://community.kog.tw/og.png",
          },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:width", content: "1200" },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:height", content: "630" },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image",
            content: "https://community.kog.tw/og.png",
          },
        },
        { tag: "meta", attrs: { name: "theme-color", content: "#0d0d10" } },
      ],
      plugins: [
        starlightLinksValidator({ errorOnRelativeLinks: false, exclude: ["/blog", "/blog/**"] }),
        starlightBlog({
          authors: {
            avolicious: {
              name: "Avolicious",
              title: "Project Maintainer",
              picture: "authors/avolicious.webp",
              url: "https://kog.tw",
            },
          },
        }),
      ],
    }),
  ],
});

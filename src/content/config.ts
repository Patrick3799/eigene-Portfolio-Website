import { defineCollection, z } from "astro:content";

// Referenzprojekte fürs Portfolio-Grid und die Detailseiten.
// Bildpfade sind bewusst einfache Strings (z.B. "/images/projects/xy/cover.jpg") statt der
// Astro image()-Helper: Bilder liegen in public/ und können so ohne Code-Kenntnisse ausgetauscht
// werden, indem einfach eine Datei mit demselben Namen ersetzt wird.
const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    client: z.string(),
    summary: z.string(),
    // Reihenfolge im Grid: kleinere Zahl = weiter vorne. Doppelte Werte sind erlaubt.
    order: z.number().default(99),
    skills: z.array(z.string()),
    liveUrl: z.string().url().optional(),
    coverImage: z.string(),
    coverImageAlt: z.string(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
        })
      )
      .default([]),
    publishedAt: z.date(),
    // Blendet Platzhalterprojekte optional aus, ohne die Datei löschen zu müssen.
    draft: z.boolean().default(false),
  }),
});

// Blog-Struktur ist vorbereitet, aber noch nicht in der Hauptnavigation verlinkt.
const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    coverImage: z.string().optional(),
    coverImageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };

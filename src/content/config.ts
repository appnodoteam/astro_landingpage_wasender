import { defineCollection, z } from "astro:content";

const seoSchema = z
  .object({
    // Título completo para <title> y og:title. Si falta: "<title> | WhaCloud".
    page_title: z.string().nullish(),
    page_description: z.string().nullish(),
    canonical_url: z.string().nullish(),
    featured_image: z.string().nullish(),
    featured_image_alt: z.string().nullish(),
    open_graph_type: z.string().nullish(),
    no_index: z.boolean().default(false),
  })
  .optional();

const pagesCollection = defineCollection({
  schema: z.object({
    _schema: z.any().optional(),
    hidden: z.boolean().optional().default(false),
    title: z.string(),
    content_blocks: z.array(z.any()),
    seo: seoSchema,
  }),
});

export const collections = {
  pages: pagesCollection,
};

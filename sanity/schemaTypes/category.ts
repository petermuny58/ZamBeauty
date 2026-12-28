import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Category name",
      type: "string",
      description: "Shown on department tiles and menus (e.g. Groceries).",
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Tap Generate to fill this automatically from the name.",
      options: {
        source: "name",
        maxLength: 64,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Category photo",
      type: "image",
      description: "Clear square photo showing real stock for this department.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Short description of what is in the photo.",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "text",
      rows: 2,
      description: "Optional one-sentence summary of what shoppers find here.",
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers show first (1, 2, 3...).",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "order",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: typeof subtitle === "number" ? `Order: ${subtitle}` : "No order set",
        media,
      };
    },
  },
});

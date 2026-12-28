import { defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Product name",
      type: "string",
      description: "Clear name shoppers will recognise (e.g. Cooking oil 2L).",
      validation: (rule) => rule.required().min(2).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Tap Generate to fill this automatically from the product name.",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Short details about size, brand, or what is included.",
    }),
    defineField({
      name: "price",
      title: "Price (ZMW)",
      type: "number",
      description: "Enter numbers only in kwacha (for example: 150 or 99.50).",
      validation: (rule) =>
        rule
          .required()
          .min(0)
          .error("Every product must have a price of 0 or more before publishing."),
    }),
    defineField({
      name: "wasPrice",
      title: "Previous price (ZMW)",
      type: "number",
      description: "Optional old price to show crossed out on a deal.",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "inStock",
      title: "In stock (show as available)",
      type: "boolean",
      description: "Turn off to hide availability or mark as out of stock.",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "Featured on homepage",
      type: "boolean",
      description: "Turn on to show this item in the Featured deals row on the homepage.",
      initialValue: false,
    }),
    defineField({
      name: "badge",
      title: "Badge label",
      type: "string",
      description: "Optional short red badge (e.g. Deal, Save, New).",
      validation: (rule) => rule.max(20),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      description: "Required. Pick the department this product belongs to.",
      validation: (rule) =>
        rule.required().error("Choose a category before publishing this product."),
    }),
    defineField({
      name: "image",
      title: "Main image",
      type: "image",
      description: "Required. Clear photo of the product with its alt text filled in.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Required. Briefly describe the product for screen readers and slow connections.",
          validation: (rule) =>
            rule.required().min(3).error("Add a short alt text description for the main image."),
        }),
      ],
      validation: (rule) =>
        rule.required().error("Upload a main product image before publishing."),
    }),
    defineField({
      name: "images",
      title: "Extra images",
      type: "array",
      description: "Optional additional photos (e.g. price tag close-up or other angles).",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
              description: "Short description of this photo.",
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "name",
      price: "price",
      inStock: "inStock",
      media: "image",
    },
    prepare({ title, price, inStock, media }) {
      const priceText = typeof price === "number" ? `K${price}` : "No price";
      const stockText = inStock === false ? " · Out of stock" : " · In stock";
      return {
        title,
        subtitle: `${priceText}${stockText}`,
        media,
      };
    },
  },
});

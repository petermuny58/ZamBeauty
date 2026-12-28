import { groq } from "next-sanity";

export const CATEGORIES_QUERY = groq`*[_type == "category"] | order(order asc, name asc) {
  _id,
  name,
  "slug": slug.current,
  description,
  order,
  image {
    asset,
    alt,
    hotspot,
    crop
  }
}`;

export const PRODUCTS_QUERY = groq`*[_type == "product" && defined(slug.current) && defined(category->slug.current)] | order(featured desc, name asc) {
  _id,
  name,
  "slug": slug.current,
  description,
  price,
  wasPrice,
  inStock,
  featured,
  badge,
  "department": category->slug.current,
  image {
    asset,
    alt,
    hotspot,
    crop
  },
  images[] {
    asset,
    alt,
    hotspot,
    crop
  }
}`;

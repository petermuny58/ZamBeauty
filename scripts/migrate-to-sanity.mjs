import { createReadStream, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2026-12-01";
const token = process.env.SANITY_API_WRITE_TOKEN?.trim();

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Set it in .env.local or your shell before running.");
  process.exit(1);
}
if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN. Create an Editor token in Sanity and pass it in your shell.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const rootDir = process.cwd();
const categories = JSON.parse(readFileSync(path.join(rootDir, "data", "categories.json"), "utf8"));
const products = JSON.parse(readFileSync(path.join(rootDir, "data", "products.json"), "utf8"));

const uploadedAssets = new Map();

async function uploadLocalImage(publicPath, alt) {
  if (!publicPath) return undefined;
  const cachedId = uploadedAssets.get(publicPath);
  if (cachedId) {
    return {
      _type: "image",
      asset: { _type: "reference", _ref: cachedId },
      alt,
    };
  }

  const relative = publicPath.replace(/^\/+/, "");
  const fullPath = path.join(rootDir, "public", relative);
  if (!existsSync(fullPath)) {
    throw new Error(`Image file not found on disk: ${fullPath}`);
  }

  const asset = await client.assets.upload("image", createReadStream(fullPath), {
    filename: path.basename(fullPath),
  });
  uploadedAssets.set(publicPath, asset._id);
  console.log(`Uploaded image: ${publicPath} -> ${asset._id}`);

  return {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
    alt,
  };
}

async function run() {
  console.log(`Migrating to Sanity (${projectId} / ${dataset})...`);

  for (const cat of categories) {
    const image = await uploadLocalImage(cat.image || "/placeholders/store.svg", cat.name);
    const doc = {
      _id: `category-${cat.slug}`,
      _type: "category",
      name: cat.name,
      slug: { _type: "slug", current: cat.slug },
      description: cat.description,
      order: cat.order,
      ...(image ? { image } : {}),
    };
    await client.createOrReplace(doc);
    console.log(`Category saved: ${doc._id} (${doc.name})`);
  }

  for (const product of products) {
    const image = await uploadLocalImage(product.image, product.name);
    const doc = {
      _id: `product-${product.slug}`,
      _type: "product",
      name: product.name,
      slug: { _type: "slug", current: product.slug },
      description: `${product.name} stocked at ZamBeauty One Stop Shop.`,
      price: product.price,
      ...(typeof product.wasPrice === "number" ? { wasPrice: product.wasPrice } : {}),
      inStock: product.inStock,
      featured: Boolean(product.featured),
      ...(product.badge ? { badge: product.badge } : {}),
      category: { _type: "reference", _ref: `category-${product.department}` },
      ...(image ? { image } : {}),
    };
    await client.createOrReplace(doc);
    console.log(`Product saved: ${doc._id} (${doc.name})`);
  }

  console.log(`Done! Imported ${categories.length} categories and ${products.length} products.`);
}

run().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});

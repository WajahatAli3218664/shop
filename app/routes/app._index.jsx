import { useEffect } from "react";
import { useFetcher, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";

const PRODUCT_CATALOG = [
  {
    handle: "classic-crew-tee-black",
    title: "Classic Crew Tee - Black",
    descriptionHtml:
      "<p>Premium cotton t-shirt with a clean fit for everyday wear.</p>",
    price: "29.00",
    compareAtPrice: "39.00",
    vendor: "WajahatEcom",
    productType: "T-Shirts",
    tags: ["new-arrival", "tshirts", "best-seller"],
    collections: ["new-arrivals", "men-tshirts", "best-sellers"],
  },
  {
    handle: "classic-crew-tee-white",
    title: "Classic Crew Tee - White",
    descriptionHtml:
      "<p>Soft and breathable tee designed for all-day comfort.</p>",
    price: "29.00",
    compareAtPrice: "39.00",
    vendor: "WajahatEcom",
    productType: "T-Shirts",
    tags: ["new-arrival", "tshirts"],
    collections: ["new-arrivals", "men-tshirts"],
  },
  {
    handle: "oversized-street-tee-olive",
    title: "Oversized Street Tee - Olive",
    descriptionHtml:
      "<p>Relaxed oversized profile with drop shoulders and premium drape.</p>",
    price: "34.00",
    compareAtPrice: "44.00",
    vendor: "WajahatEcom",
    productType: "T-Shirts",
    tags: ["tshirts", "streetwear", "best-seller"],
    collections: ["men-tshirts", "best-sellers"],
  },
  {
    handle: "slim-denim-jeans-mid-blue",
    title: "Slim Denim Jeans - Mid Blue",
    descriptionHtml:
      "<p>Stretch denim jeans with a modern slim cut and clean wash.</p>",
    price: "59.00",
    compareAtPrice: "79.00",
    vendor: "WajahatEcom",
    productType: "Jeans",
    tags: ["new-arrival", "denim"],
    collections: ["new-arrivals", "denim-jeans"],
  },
  {
    handle: "tapered-denim-jeans-charcoal",
    title: "Tapered Denim Jeans - Charcoal",
    descriptionHtml:
      "<p>Comfort-stretch tapered denim with premium finishing details.</p>",
    price: "64.00",
    compareAtPrice: "84.00",
    vendor: "WajahatEcom",
    productType: "Jeans",
    tags: ["denim", "best-seller"],
    collections: ["denim-jeans", "best-sellers"],
  },
  {
    handle: "relaxed-denim-jeans-lightwash",
    title: "Relaxed Denim Jeans - Light Wash",
    descriptionHtml:
      "<p>Relaxed fit jeans for casual looks with a vintage-inspired wash.</p>",
    price: "62.00",
    compareAtPrice: "82.00",
    vendor: "WajahatEcom",
    productType: "Jeans",
    tags: ["denim"],
    collections: ["denim-jeans"],
  },
  {
    handle: "urban-runner-sneaker-white",
    title: "Urban Runner Sneaker - White",
    descriptionHtml:
      "<p>Lightweight sneaker with responsive cushioning and minimal styling.</p>",
    price: "89.00",
    compareAtPrice: "109.00",
    vendor: "WajahatEcom",
    productType: "Sneakers",
    tags: ["new-arrival", "sneakers", "best-seller"],
    collections: ["new-arrivals", "sneakers", "best-sellers"],
  },
  {
    handle: "urban-runner-sneaker-black",
    title: "Urban Runner Sneaker - Black",
    descriptionHtml:
      "<p>Everyday sneaker with grippy sole and comfortable knit upper.</p>",
    price: "89.00",
    compareAtPrice: "109.00",
    vendor: "WajahatEcom",
    productType: "Sneakers",
    tags: ["sneakers"],
    collections: ["sneakers"],
  },
  {
    handle: "retro-court-sneaker-cream",
    title: "Retro Court Sneaker - Cream",
    descriptionHtml:
      "<p>Retro-inspired court silhouette with soft interior lining.</p>",
    price: "95.00",
    compareAtPrice: "119.00",
    vendor: "WajahatEcom",
    productType: "Sneakers",
    tags: ["sneakers", "best-seller"],
    collections: ["sneakers", "best-sellers"],
  },
  {
    handle: "signature-leather-belt-tan",
    title: "Signature Leather Belt - Tan",
    descriptionHtml:
      "<p>Full-grain leather belt with brushed steel buckle.</p>",
    price: "35.00",
    compareAtPrice: "45.00",
    vendor: "WajahatEcom",
    productType: "Accessories",
    tags: ["accessories", "new-arrival"],
    collections: ["accessories", "new-arrivals"],
  },
  {
    handle: "signature-leather-belt-black",
    title: "Signature Leather Belt - Black",
    descriptionHtml:
      "<p>Classic black leather belt crafted for formal and casual wear.</p>",
    price: "35.00",
    compareAtPrice: "45.00",
    vendor: "WajahatEcom",
    productType: "Accessories",
    tags: ["accessories"],
    collections: ["accessories"],
  },
  {
    handle: "minimalist-canvas-backpack",
    title: "Minimalist Canvas Backpack",
    descriptionHtml:
      "<p>Durable canvas backpack with padded straps and laptop sleeve.</p>",
    price: "69.00",
    compareAtPrice: "89.00",
    vendor: "WajahatEcom",
    productType: "Accessories",
    tags: ["accessories", "best-seller"],
    collections: ["accessories", "best-sellers"],
  },
];

const COLLECTION_CATALOG = [
  {
    handle: "new-arrivals",
    title: "New Arrivals",
    descriptionHtml:
      "<p>Fresh drops from the latest WajahatEcom collection.</p>",
  },
  {
    handle: "best-sellers",
    title: "Best Sellers",
    descriptionHtml:
      "<p>Most-loved picks chosen by customers every week.</p>",
  },
  {
    handle: "men-tshirts",
    title: "Men T-Shirts",
    descriptionHtml: "<p>Clean fits and premium fabrics for daily wear.</p>",
  },
  {
    handle: "denim-jeans",
    title: "Denim Jeans",
    descriptionHtml: "<p>Modern denim fits with comfort-stretch quality.</p>",
  },
  {
    handle: "sneakers",
    title: "Sneakers",
    descriptionHtml: "<p>Street-ready sneakers for effortless style.</p>",
  },
  {
    handle: "accessories",
    title: "Accessories",
    descriptionHtml:
      "<p>Belts, bags, and finishing pieces for a complete outfit.</p>",
  },
];

const PRODUCT_LOOKUP_QUERY = `#graphql
  query productLookup($query: String!) {
    products(first: 1, query: $query) {
      nodes {
        id
        handle
        variants(first: 1) {
          nodes {
            id
          }
        }
      }
    }
  }
`;

const PRODUCT_CREATE_MUTATION = `#graphql
  mutation createProduct($product: ProductCreateInput!) {
    productCreate(product: $product) {
      product {
        id
        title
        handle
        variants(first: 1) {
          nodes {
            id
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const PRODUCT_VARIANT_UPDATE_MUTATION = `#graphql
  mutation updateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
    productVariantsBulkUpdate(productId: $productId, variants: $variants) {
      productVariants {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const COLLECTION_LOOKUP_QUERY = `#graphql
  query collectionLookup($query: String!) {
    collections(first: 1, query: $query) {
      nodes {
        id
        handle
      }
    }
  }
`;

const COLLECTION_CREATE_MUTATION = `#graphql
  mutation createCollection($input: CollectionInput!) {
    collectionCreate(input: $input) {
      collection {
        id
        title
        handle
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const COLLECTION_ADD_PRODUCTS_MUTATION = `#graphql
  mutation addProductsToCollection($id: ID!, $productIds: [ID!]!) {
    collectionAddProducts(id: $id, productIds: $productIds) {
      collection {
        id
        handle
      }
      userErrors {
        field
        message
      }
    }
  }
`;

async function runGraphQL(admin, query, variables = {}) {
  const response = await admin.graphql(query, { variables });
  const responseJson = await response.json();

  if (responseJson.errors?.length) {
    throw new Error(responseJson.errors.map((error) => error.message).join("; "));
  }

  return responseJson.data;
}

function throwOnUserErrors(userErrors, contextLabel) {
  if (!userErrors || userErrors.length === 0) return;
  const errorText = userErrors.map((error) => error.message).join("; ");
  throw new Error(`${contextLabel}: ${errorText}`);
}

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  return { shop: session.shop };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);

  try {
    const summary = {
      productsCreated: 0,
      productsExisting: 0,
      collectionsCreated: 0,
      collectionsExisting: 0,
      linksProcessed: 0,
    };

    const productIdByHandle = {};

    for (const product of PRODUCT_CATALOG) {
      const productLookup = await runGraphQL(admin, PRODUCT_LOOKUP_QUERY, {
        query: `handle:${product.handle}`,
      });

      let productNode = productLookup.products.nodes[0];

      if (productNode) {
        summary.productsExisting += 1;
      } else {
        const created = await runGraphQL(admin, PRODUCT_CREATE_MUTATION, {
          product: {
            title: product.title,
            handle: product.handle,
            descriptionHtml: product.descriptionHtml,
            productType: product.productType,
            vendor: product.vendor,
            tags: product.tags,
            status: "ACTIVE",
          },
        });

        throwOnUserErrors(
          created.productCreate.userErrors,
          `Unable to create product ${product.title}`,
        );

        productNode = created.productCreate.product;
        summary.productsCreated += 1;
      }

      const firstVariantId = productNode?.variants?.nodes?.[0]?.id;

      if (firstVariantId) {
        const variantUpdate = await runGraphQL(admin, PRODUCT_VARIANT_UPDATE_MUTATION, {
          productId: productNode.id,
          variants: [
            {
              id: firstVariantId,
              price: product.price,
              compareAtPrice: product.compareAtPrice,
              inventoryPolicy: "CONTINUE",
            },
          ],
        });

        throwOnUserErrors(
          variantUpdate.productVariantsBulkUpdate.userErrors,
          `Unable to update price for ${product.title}`,
        );
      }

      productIdByHandle[product.handle] = productNode.id;
    }

    const collectionIdByHandle = {};

    for (const collection of COLLECTION_CATALOG) {
      const collectionLookup = await runGraphQL(admin, COLLECTION_LOOKUP_QUERY, {
        query: `handle:${collection.handle}`,
      });

      let collectionNode = collectionLookup.collections.nodes[0];

      if (collectionNode) {
        summary.collectionsExisting += 1;
      } else {
        const created = await runGraphQL(admin, COLLECTION_CREATE_MUTATION, {
          input: {
            title: collection.title,
            handle: collection.handle,
            descriptionHtml: collection.descriptionHtml,
          },
        });

        throwOnUserErrors(
          created.collectionCreate.userErrors,
          `Unable to create collection ${collection.title}`,
        );

        collectionNode = created.collectionCreate.collection;
        summary.collectionsCreated += 1;
      }

      collectionIdByHandle[collection.handle] = collectionNode.id;
    }

    for (const collection of COLLECTION_CATALOG) {
      const collectionId = collectionIdByHandle[collection.handle];
      const productIds = PRODUCT_CATALOG.filter((product) =>
        product.collections.includes(collection.handle),
      )
        .map((product) => productIdByHandle[product.handle])
        .filter(Boolean);

      if (!collectionId || productIds.length === 0) continue;

      const linked = await runGraphQL(admin, COLLECTION_ADD_PRODUCTS_MUTATION, {
        id: collectionId,
        productIds,
      });

      const actionableErrors =
        linked.collectionAddProducts.userErrors?.filter(
          (error) => !error.message.toLowerCase().includes("already"),
        ) || [];

      throwOnUserErrors(
        actionableErrors,
        `Unable to link products in collection ${collection.title}`,
      );

      summary.linksProcessed += productIds.length;
    }

    return {
      ok: true,
      summary,
      shop: session.shop,
      collections: COLLECTION_CATALOG.map((collection) => collection.handle),
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
    };
  }
};

export default function Index() {
  const fetcher = useFetcher();
  const { shop } = useLoaderData();
  const shopify = useAppBridge();
  const isLoading =
    ["loading", "submitting"].includes(fetcher.state) &&
    fetcher.formMethod === "POST";

  useEffect(() => {
    if (!fetcher.data) return;

    if (fetcher.data.ok) {
      shopify.toast.show("Catalog and collections are ready.");
      return;
    }

    if (fetcher.data.error) {
      shopify.toast.show(fetcher.data.error, { isError: true });
    }
  }, [fetcher.data, shopify]);

  return (
    <s-page heading="Store Setup">
      <s-button
        slot="primary-action"
        onClick={() => fetcher.submit({}, { method: "POST" })}
        {...(isLoading ? { loading: true } : {})}
      >
        Create Products and Collections
      </s-button>

      <s-section heading="Automated catalog setup">
        <s-paragraph>
          This action creates a ready-to-sell catalog for your storefront and
          links products into clean collections. It is safe to run more than
          once.
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>12 fashion products with pricing</s-list-item>
          <s-list-item>6 collection pages</s-list-item>
          <s-list-item>
            Product linking across New Arrivals and Best Sellers
          </s-list-item>
        </s-unordered-list>
      </s-section>

      {fetcher.data?.ok && (
        <s-section heading="Setup result">
          <s-stack direction="block" gap="base">
            <s-paragraph>
              Products created: {fetcher.data.summary.productsCreated}
            </s-paragraph>
            <s-paragraph>
              Products already present: {fetcher.data.summary.productsExisting}
            </s-paragraph>
            <s-paragraph>
              Collections created: {fetcher.data.summary.collectionsCreated}
            </s-paragraph>
            <s-paragraph>
              Collections already present: {" "}
              {fetcher.data.summary.collectionsExisting}
            </s-paragraph>
            <s-paragraph>
              Product links processed: {fetcher.data.summary.linksProcessed}
            </s-paragraph>
            <s-stack direction="inline" gap="base">
              <s-button
                href={`https://${shop}/collections`}
                target="_blank"
                variant="secondary"
              >
                View collections page
              </s-button>
              <s-button
                href={`https://${shop}/collections/new-arrivals`}
                target="_blank"
                variant="secondary"
              >
                View new arrivals
              </s-button>
            </s-stack>
          </s-stack>
        </s-section>
      )}

      <s-section slot="aside" heading="What this does">
        <s-unordered-list>
          <s-list-item>Creates products only if handle does not exist</s-list-item>
          <s-list-item>Creates collections only if handle does not exist</s-list-item>
          <s-list-item>Updates variant pricing and keeps stock sellable</s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};

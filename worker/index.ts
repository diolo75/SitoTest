import { products, productSummaries } from "./products";

const jsonResponse = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "public, max-age=60",
    },
  });

export default {
  fetch(request: Request): Response {
    const { pathname } = new URL(request.url);

    if (!pathname.startsWith("/api/")) {
      return new Response("Risorsa non trovata.", { status: 404 });
    }

    if (request.method !== "GET") {
      return jsonResponse({ error: "Metodo non consentito." }, 405);
    }

    if (pathname === "/api/products") {
      return jsonResponse(productSummaries);
    }

    const slug = pathname.startsWith("/api/products/")
      ? pathname.slice("/api/products/".length)
      : "";
    const product = products.find((item) => item.slug === slug);

    if (!product) {
      return jsonResponse({ error: "Prodotto non trovato." }, 404);
    }

    return jsonResponse(product);
  },
};

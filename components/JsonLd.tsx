// Emits schema.org structured data for review rich-results in Google.
export function ReviewJsonLd({
  name,
  brand,
  rating,
  reviewBody,
}: {
  name: string;
  brand: string;
  rating: number;
  reviewBody: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "Product", name, brand: { "@type": "Brand", name: brand } },
    reviewRating: {
      "@type": "Rating",
      ratingValue: rating,
      bestRating: 5,
    },
    author: { "@type": "Organization", name: "The Blank Edit" },
    reviewBody,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

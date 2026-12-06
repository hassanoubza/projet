const SITE_URL = "https://tripstomarrakech.com";

export default function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Trips To Marrakech",
        alternateName: ["TripsToMarrakech", "tripstomarrakech.com"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#organization`,
        name: "Trips To Marrakech",
        alternateName: "TripsToMarrakech",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/logo.png`,
        description:
          "Local Morocco tour company based in Marrakech offering private tours, Marrakech day trips and Sahara Desert tours.",
        telephone: "+212643577845",
        email: "info@tripstomarrakech.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Marrakech",
          postalCode: "40160",
          addressCountry: "MA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 31.576687,
          longitude: -8.0578028,
        },
        hasMap: "https://maps.app.goo.gl/bdwUWEYUNQRzciQ2A",
        areaServed: "Morocco",
        sameAs: [
          "https://www.instagram.com/tripstomarrakech",
          "https://www.facebook.com/people/Trips-To-Marrakech/61594154845172/",
          "https://www.tripadvisor.com/Attraction_Review-g293734-d34332055-Reviews-Trips_To_Marrakech-Marrakech_Marrakech_Safi.html",
          "https://maps.app.goo.gl/bdwUWEYUNQRzciQ2A",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

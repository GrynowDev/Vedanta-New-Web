import ApartmentsPage from "@/views/Apartments";

export const dynamic = "force-static";

export const metadata = {
  title: {
    absolute: "Luxury Apartments in Kufri | Serviced Residences Near Shimla",
  },
  description:
    "Book serviced studio, one and two-bedroom apartments at Vedanta in Kufri near Shimla — self-contained residences inside a gated mountain community. Enquire now.",
  alternates: {
    canonical: "/luxury-apartments-in-kufri",
  },
  openGraph: {
    title: "Luxury Apartments in Kufri | Serviced Residences Near Shimla",
    description:
      "Book serviced studio, one and two-bedroom apartments at Vedanta in Kufri near Shimla — self-contained residences inside a gated mountain community.",
    url: "/luxury-apartments-in-kufri",
  },
};

export default function Page() {
  return <ApartmentsPage />;
}

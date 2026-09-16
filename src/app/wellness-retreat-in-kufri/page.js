import WellnessPage from "@/views/Wellness";

export const dynamic = "force-static";

export const metadata = {
  title: {
    absolute: "Wellness Retreat in Kufri | Vedanta Wellness Near Shimla",
  },
  description:
    "Forest therapy, sunrise yoga, meditation and Himalayan spa rituals at Vedanta in Kufri near Shimla. Discover wellness built around mountain altitude and quiet.",
  alternates: {
    canonical: "/wellness-retreat-in-kufri",
  },
  openGraph: {
    title: "Wellness Retreat in Kufri | Vedanta Wellness Near Shimla",
    description:
      "Forest therapy, sunrise yoga, meditation and Himalayan spa rituals at Vedanta in Kufri near Shimla. Discover wellness built around mountain altitude and quiet.",
    url: "/wellness-retreat-in-kufri",
  },
};

export default function Page() {
  return <WellnessPage />;
}

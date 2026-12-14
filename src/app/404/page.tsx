import type { Metadata } from "next";
import { NotFoundContent } from "@/components/common/NotFoundContent";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The requested page could not be found on TurbinX.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page404() {
  return <NotFoundContent />;
}

import { notFound } from "next/navigation";
import { PhonePreviewWorkspace } from "./phone-preview-workspace";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Phone Preview Workspace | Qorpera",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PhonePreviewPage() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_PHONE_PREVIEW !== "true") {
    notFound();
  }

  return <PhonePreviewWorkspace />;
}

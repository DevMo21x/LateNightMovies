import { Link } from "react-router-dom";
import { PageMessage } from "../components/PageMessage";

export function NotFoundPage() {
  return (
    <PageMessage
      eyebrow="404"
      title="This page is off the marquee"
      description="The route does not exist in the public movie app. Return to the home page to browse the full catalog."
      action={
        <Link
          to="/"
          className="rounded-full border border-amber-200/25 bg-amber-300/10 px-5 py-3 text-sm font-semibold text-amber-100 transition hover:bg-amber-300/15"
        >
          Go to home page
        </Link>
      }
    />
  );
}

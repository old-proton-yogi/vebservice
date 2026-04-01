import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Layout>
      <section className="min-h-[60vh] flex items-center justify-center px-12 bg-warm">
        <div className="text-center max-w-lg">
          <div className="font-serif font-light text-[128px] text-pine leading-none mb-6">
            404
          </div>
          <h1 className="font-serif font-light text-char text-[48px] mb-4 leading-tight">
            Sidan kunde inte <em className="text-pine not-italic font-serif">hittas</em>
          </h1>
          <p className="text-[17px] font-light text-char leading-relaxed mb-8 max-w-md mx-auto">
            Sidan du letar efter finns inte. Det är möjligt att den har tagits bort eller att webbadressen är felaktig.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.25 bg-pine text-cream rounded-full text-[14px] font-medium hover:opacity-90 transition-opacity"
          >
            Tillbaka till startsidan →
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;

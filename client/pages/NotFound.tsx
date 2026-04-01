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
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
          <div className="text-7xl font-bold text-accent mb-6">404</div>
          <h1 className="text-4xl font-bold mb-4">Sidan kunde inte hittas</h1>
          <p className="text-lg text-foreground/70 mb-8">
            Sidan du letar efter finns inte. Det är möjligt att den har tagits bort eller att webbadressen är felaktig.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-accent text-background font-medium rounded hover:opacity-90 transition-opacity"
          >
            Tillbaka till startsidan
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;

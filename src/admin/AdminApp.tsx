import { useCallback, useEffect, useState } from "react";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";

type AdminPage = "admin" | "admin-login";

function getPageFromLocation(): AdminPage {
  return window.location.pathname === "/admin" ? "admin" : "admin-login";
}

export default function AdminApp() {
  const [page, setPage] = useState<AdminPage>(getPageFromLocation);

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((nextPage: string) => {
    const isDashboard = nextPage === "admin";
    const path = isDashboard ? "/admin" : "/";
    window.history.pushState({}, "", path);
    setPage(isDashboard ? "admin" : "admin-login");
  }, []);

  return page === "admin"
    ? <AdminDashboard navigate={navigate} />
    : <AdminLogin navigate={navigate} />;
}

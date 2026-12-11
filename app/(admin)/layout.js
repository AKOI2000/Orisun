import { connection } from "next/server";
import { Toaster } from "react-hot-toast";
import { DashboardProvider } from "@/app/_context/DashboardContext";
import { getPendingCommentCount } from "@/lib/comments";
import Sidebar from "@/app/_components/Sidebar";
import DashboardHead from "@/app/_components/DashboardHead";
import "@/app/index.css";

export default async function AdminLayout({ children }) {
  // Always read the live count; approving/deleting a comment calls
  // router.refresh(), which re-renders this layout with the new number.
  await connection();
  const pendingCommentCount = await getPendingCommentCount();

  return (
    <>
       <Toaster
        toastOptions={{
          duration: 4000,
          style: {
            fontSize: "1.6rem",
            padding: "1.2rem 2rem",
            minWidth: "300px",
          },
        }}
      />
      <DashboardProvider>
        <div className="admin-shell">
          <Sidebar pendingCommentCount={pendingCommentCount} />
          <div className="admin-shell__body">
            <DashboardHead />
            <main className="admin-shell__main">{children}</main>
          </div>
        </div>
      </DashboardProvider>
    </>
  );
}

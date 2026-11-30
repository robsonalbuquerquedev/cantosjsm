import type { Metadata } from "next";
import AdminSorteio from "./AdminSorteio";

export const metadata: Metadata = {
    title: "Organizar Amigo Chocolate",
    robots: { index: false, follow: false },
};

export default function Page() {
    return <AdminSorteio />;
}

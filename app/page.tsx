"use client";
import ReleaseList from "@/components/ReleaseList";
import { useEffect, useState } from "react";


export default function Home() {
    const [releases, setReleases] = useState<IRelease[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    const fetchReleases = async () => {
        try {
            const response = await fetch("/api/release");
            if (!response.ok) {
                throw new Error("Failed to fetch releases");
            }
            const data = await response.json();
            setReleases(data);
            setError("");
        } catch (error: unknown) {
            setError(error instanceof Error ? error.message : "Failed to fetch releases");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this release?")) return;
        try {
            const response = await fetch(`/api/release/${id}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Failed to delete release");
            }
            // Refresh list
            fetchReleases()
        } catch (error: unknown) {
            alert(error instanceof Error ? error.message : "Failed to delete release");
        }
    };

    useEffect(() => {
        fetchReleases();
    }, []);

    return (
        <div className="w-full">
            {loading ? (
                <div className="p-12 text-center text-slate-500 font-medium">
                    Loading releases...
                </div>
            ) : error ? (
                <div className="p-12 text-center text-red-500 font-medium">
                    Error: {error}
                </div>
            ) : (
                <ReleaseList releases={releases} onDelete={handleDelete} />
            )}
        </div>
    );
}

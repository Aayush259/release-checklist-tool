"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ReleaseForm from "@/components/ReleaseForm";

export default function ReleaseDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const isNew = id === "new";

    const [release, setRelease] = useState<IRelease | null>(null);
    const [loading, setLoading] = useState(!isNew);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isNew) return;

        const fetchRelease = async () => {
            try {
                const response = await fetch(`/api/release/${id}`);
                if (!response.ok) {
                    throw new Error("Failed to load release details");
                }
                const data: IRelease = await response.json();
                setRelease(data);
            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : "An error occurred");
            } finally {
                setLoading(false);
            }
        };

        fetchRelease();
    }, [id, isNew]);

    if (loading) {
        return (
            <div className="p-12 text-center text-slate-500 font-medium bg-[#F8FAFC]">
                Loading release details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-12 text-center text-red-500 font-medium bg-[#F8FAFC]">
                <p className="mb-4">Error: {error}</p>
                <Link href="/" className="text-[#6366F1] underline font-semibold">
                    Back to all releases
                </Link>
            </div>
        );
    }

    return <ReleaseForm id={id} initialData={release} />;
}

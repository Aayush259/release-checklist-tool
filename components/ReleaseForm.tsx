"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiTrash2, FiCheck } from "react-icons/fi";

interface ReleaseFormProps {
    id: string;
    initialData: IRelease | null;
}

const ReleaseForm = ({ id, initialData }: ReleaseFormProps) => {
    const router = useRouter();
    const isNew = id === "new";
    const [saving, setSaving] = useState(false);

    // Form states
    const [name, setName] = useState(initialData?.name || "");
    const [date, setDate] = useState(() => {
        if (initialData?.date) {
            return new Date(initialData.date).toISOString().split("T")[0];
        }
        return new Date().toISOString().split("T")[0];
    });
    const [githubPrsMerged, setGithubPrsMerged] = useState(
        initialData?.githubPrsMerged || false
    );
    const [changelogUpdated, setChangelogUpdated] = useState(
        initialData?.changelogUpdated || false
    );
    const [testsPassing, setTestsPassing] = useState(
        initialData?.testsPassing || false
    );
    const [githubReleaseCreated, setGithubReleaseCreated] = useState(
        initialData?.githubReleaseCreated || false
    );
    const [deployedDemo, setDeployedDemo] = useState(
        initialData?.deployedDemo || false
    );
    const [testedDemo, setTestedDemo] = useState(
        initialData?.testedDemo || false
    );
    const [deployedProduction, setDeployedProduction] = useState(
        initialData?.deployedProduction || false
    );
    const [remarks, setRemarks] = useState(initialData?.remarks || "");

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert("Release name/version is required.");
            return;
        }
        if (!date) {
            alert("Release date is required.");
            return;
        }

        setSaving(true);

        // Auto-calculate status based on checklists checked count
        const checkedCount = [
            githubPrsMerged,
            changelogUpdated,
            testsPassing,
            githubReleaseCreated,
            deployedDemo,
            testedDemo,
            deployedProduction,
        ].filter(Boolean).length;

        const status = checkedCount === 7 ? "DONE" : checkedCount > 0 ? "ONGOING" : "PLANNED";

        const payload = {
            name,
            date,
            status,
            githubPrsMerged,
            changelogUpdated,
            testsPassing,
            githubReleaseCreated,
            deployedDemo,
            testedDemo,
            deployedProduction,
            remarks: remarks.trim() || null,
        };

        try {
            const url = isNew ? "/api/release" : `/api/release/${id}`;
            const method = isNew ? "POST" : "PATCH";

            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to save release");
            }

            router.push("/");
        } catch (err: unknown) {
            alert(err instanceof Error ? err.message : "Failed to save release");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this release?")) return;
        try {
            const response = await fetch(`/api/release/${id}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to delete release");
            }
            router.push("/");
        } catch (err: unknown) {
            alert(err instanceof Error ? err.message : "Failed to delete release");
        }
    };

    return (
        <div className="w-full">
            {/* Header bar */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="flex items-center gap-2 text-sm">
                    <Link href="/" className="text-[#6366F1] font-semibold hover:underline">
                        All releases
                    </Link>
                    <span className="text-[#94A3B8]">&gt;</span>
                    <span className="text-[#94A3B8] font-medium">
                        {isNew ? "New release" : name}
                    </span>
                </div>

                {!isNew && (
                    <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 bg-[#6366F1] hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer"
                    >
                        <span>Delete</span>
                        <FiTrash2 className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Form content */}
            <form onSubmit={handleSave} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Release Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                            Release
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Version 1.0.1"
                            required
                            className="w-full border border-[#E2E8F0] rounded-md px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                        />
                    </div>

                    {/* Release Date */}
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                            Date
                        </label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                            className="w-full border border-[#E2E8F0] rounded-md px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                        />
                    </div>
                </div>

                {/* Checkbox Checklist */}
                <div className="space-y-3 pt-4">
                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={githubPrsMerged}
                            onChange={(e) => setGithubPrsMerged(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>All relevant GitHub pull requests have been merged</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={changelogUpdated}
                            onChange={(e) => setChangelogUpdated(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>CHANGELOG.md files have been updated</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={testsPassing}
                            onChange={(e) => setTestsPassing(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>All tests are passing</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={githubReleaseCreated}
                            onChange={(e) => setGithubReleaseCreated(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>Releases in Github created</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={deployedDemo}
                            onChange={(e) => setDeployedDemo(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>Deployed in demo</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={testedDemo}
                            onChange={(e) => setTestedDemo(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>Tested thoroughly in demo</span>
                    </label>

                    <label className="flex items-center gap-3 text-sm text-[#334155] cursor-pointer py-0.5 select-none">
                        <input
                            type="checkbox"
                            checked={deployedProduction}
                            onChange={(e) => setDeployedProduction(e.target.checked)}
                            className="rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] h-4 w-4 cursor-pointer"
                        />
                        <span>Deployed in production</span>
                    </label>
                </div>

                {/* Additional Remarks */}
                <div className="flex flex-col gap-2 pt-4">
                    <label className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                        Additional remarks / tasks
                    </label>
                    <textarea
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Please enter any other important notes for the release"
                        className="w-full border border-[#E2E8F0] rounded-md p-3 text-sm text-slate-700 min-h-[120px] focus:outline-none focus:ring-1 focus:ring-[#6366F1] resize-y"
                    />
                </div>

                {/* Save button */}
                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white text-sm font-medium px-5 py-2.5 rounded-md shadow-sm transition-colors cursor-pointer disabled:opacity-50"
                    >
                        <span>{saving ? "Saving..." : "Save"}</span>
                        <FiCheck className="w-4 h-4" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ReleaseForm;

"use client";
import Link from "next/link";
import { FiPlus, FiEye, FiTrash2 } from "react-icons/fi";

interface ReleaseListProps {
    releases: IRelease[];
    onDelete: (id: string) => Promise<void>;
}

const ReleaseList = ({ releases, onDelete }: ReleaseListProps) => {
    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            return date.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            });
        } catch {
            return dateStr;
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case "DONE":
                return "Done";
            case "ONGOING":
                return "Ongoing";
            case "PLANNED":
                return "Planned";
            default:
                return status;
        }
    };

    return (
        <div className="w-full">
            {/* Header bar */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <span className="text-[#6366F1] font-semibold text-sm">All releases</span>
                <Link
                    href="/release/new"
                    className="flex items-center gap-2 bg-[#6366F1] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
                >
                    <span>New release</span>
                    <FiPlus className="w-4 h-4" />
                </Link>
            </div>

            {/* Table */}
            {releases.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">
                    No releases found. Click &quot;New release&quot; to create one.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-[#1E293B] uppercase tracking-wider">
                                <th className="px-6 py-3.5">Release</th>
                                <th className="px-6 py-3.5">Date</th>
                                <th className="px-6 py-3.5">Status</th>
                                <th className="px-6 py-3.5 w-24"></th>
                                <th className="px-6 py-3.5 w-24"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {releases.map((release) => (
                                <tr
                                    key={release.id}
                                    className="hover:bg-slate-50 text-sm text-[#334155] transition-colors"
                                >
                                    <td className="px-6 py-4 font-medium text-slate-900">
                                        {release.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {formatDate(release.date)}
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusLabel(release.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Link
                                            href={`/release/${release.id}`}
                                            className="flex items-center gap-1.5 text-slate-600 hover:text-[#6366F1] font-medium transition-colors cursor-pointer"
                                        >
                                            <span>View</span>
                                            <FiEye className="w-4 h-4" />
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => onDelete(release.id)}
                                            className="flex items-center gap-1.5 text-slate-600 hover:text-red-600 font-medium transition-colors cursor-pointer"
                                        >
                                            <span>Delete</span>
                                            <FiTrash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ReleaseList;

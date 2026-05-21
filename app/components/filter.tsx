"use client";

export type FilterOption = "all" | "favorites";

export default function Filter({
    value,
    onChange,
}: {
    value: FilterOption;
    onChange: (value: FilterOption) => void;
}) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value as FilterOption)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
            <option value="all">All</option>
            <option value="favorites">Favorited</option>
        </select>
    );
}

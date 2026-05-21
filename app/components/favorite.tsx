"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "favorites";

export function getFavorites(): Set<string> {
    if (typeof window === "undefined") return new Set();
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
}

function saveFavorites(favorites: Set<string>) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
}

export default function Favorite({ id }: { id: string }) {
    const [isFavorited, setIsFavorited] = useState(false);

    useEffect(() => {
        setIsFavorited(getFavorites().has(id));
    }, [id]);

    function toggleFavorite(e: React.MouseEvent) {
        e.stopPropagation();
        const favorites = getFavorites();
        if (favorites.has(id)) {
            favorites.delete(id);
        } else {
            favorites.add(id);
        }
        saveFavorites(favorites);
        setIsFavorited(favorites.has(id));
    }

    return (
        <button
            onClick={toggleFavorite}
            className="absolute top-4 right-4 p-1 rounded-full bg-white/70 hover:bg-white transition-colors"
            aria-label={
                isFavorited ? "Remove from favorites" : "Add to favorites"
            }>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={isFavorited ? "red" : "none"}
                stroke={isFavorited ? "red" : "currentColor"}
                strokeWidth={2}
                className="w-6 h-6">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
            </svg>
        </button>
    );
}

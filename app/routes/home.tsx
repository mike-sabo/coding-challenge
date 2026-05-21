import { useEffect, useState } from "react";
import Card from "~/components/card";
import Banner from "~/components/banner";
import type { Route } from "./+types/home";
import Footer from "~/components/footer";
import Filter, { type FilterOption } from "~/components/filter";
import { getFavorites } from "~/components/favorite";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Images | Hope you like them!" },
        { name: "Coding Challenge", content: "Welcome to my images!" },
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
    const response = await fetch("https://picsum.photos/v2/list");

    if (!response.ok) throw new Error("Fetch from picsum api failed");

    return response;
}

export interface ImageObj {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string;
    download_url: string;
}

export default function Home({ loaderData }: Route.ComponentProps) {
    const imgData: ImageObj[] = loaderData;
    const [filter, setFilter] = useState<FilterOption>("all");
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    useEffect(() => {
        setFavorites(getFavorites());
    }, [filter]);

    const displayedImages =
        filter === "all" ? imgData : imgData.filter((i) => favorites.has(i.id));

    return (
        <>
            <main>
                <Banner
                    text="Please enjoy the images!"
                    subtext="Click on an image below to reveal the Author..."
                />
                <div className="max-w-300 m-auto px-4 mb-4">
                    <Filter value={filter} onChange={setFilter} />
                </div>
                <section className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-w-300 m-auto px-4">
                    {displayedImages.map((i) => {
                        return <Card key={i.id} {...i} />;
                    })}
                </section>
            </main>
            <Footer />
        </>
    );
}

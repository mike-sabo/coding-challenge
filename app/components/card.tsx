"use client";

import { useEffect, useState } from "react";
import type { ImageObj } from "~/routes/home";

export default function Card({
    download_url,
    width,
    height,
    author,
}: ImageObj) {
    const [showAuthor, setShowAuthor] = useState(false);

    function showHideAuthor() {
        setShowAuthor(!showAuthor);
    }

    return (
        <div
            className="rounded-md block drop-shadow-lg p-2 drop-shadow-black bg-white hover:cursor-pointer"
            onClick={showHideAuthor}>
            <img
                src={download_url}
                width={width}
                height={height}
                alt="A Sample Image"
                className="object-cover"></img>
            {author && showAuthor && <div>Author: {author}</div>}
            {!author && showAuthor && <div>Author: No Author Found</div>}
        </div>
    );
}

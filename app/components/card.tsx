"use client";

import { useEffect, useState } from "react";
import type { ImageObj } from "~/routes/home";
import Favorite from "./favorite";

export default function Card({
    id,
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
            className="rounded-md block drop-shadow-lg p-2 drop-shadow-black bg-white hover:cursor-pointer relative"
            onClick={showHideAuthor}>
            <Favorite id={id} />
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

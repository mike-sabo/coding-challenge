import { Link } from "react-router";

export default function Nav() {
    return (
        <>
            <nav>
                <ul>
                    <Link
                        to="/"
                        className="inline-flex rounded-xl px-3 py-4 underline-offset-4 hover:underline hover:text-cream">
                        <li>home</li>
                    </Link>
                </ul>
            </nav>
        </>
    );
}

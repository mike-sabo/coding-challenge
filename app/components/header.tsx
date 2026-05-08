import Nav from "./nav";

export default function Header() {
    return (
        <header className="flex flex-1 px-5 justify-between items-center bg-olive">
            <h1 className="uppercase text-2xl font-bold">Images</h1>
            <Nav />
        </header>
    );
}

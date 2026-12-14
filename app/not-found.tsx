import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div id="nfMain">
            <h1 id="mainTitle">404: Page Not Found</h1>
            <div id="nfButton">
                <button id="notFound"><Link href={"/"}>Return Home</Link></button>
            </div>
        </div>
    )
}
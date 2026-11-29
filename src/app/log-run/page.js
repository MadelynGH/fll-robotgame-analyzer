import LogRun from "../../_components/LogRun.js";
import Redirect from "../../_components/Redirect.js";
import Link from "next/link";

export default function Page() {
    return (
        <>
            <Link href="/dashboard" style={{
                position: "fixed",
                top: "25px",
                left: "25px",
                textDecoration: "none",
                color: "black",
                fontSize: "1.6em"
            }}>←</Link>
            <h2>Log New Run</h2>
            <LogRun />
            <Redirect />
        </>
    );
}
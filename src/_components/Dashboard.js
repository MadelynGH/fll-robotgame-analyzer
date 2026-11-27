"use client"
import { useEffect, useState } from "react";
import { Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";

const montserrat = Montserrat({
    weight: ["600"]
});

export default function Dashboard() {
    const [loggedRuns, updateLoggedRuns] = useState(null);
    useEffect(() => {
        updateLoggedRuns(localStorage.getItem("loggedRuns"));
    }, []);
    const router = useRouter();

    return (
        <>
            <button className={montserrat.className} onClick={() => router.push("/log-run")}>Log New Run</button>
            {loggedRuns ?
            <>
                <p>[placeholder]</p>
            </>
            : <h3>No runs logged yet.</h3>}
        </>
    );
}
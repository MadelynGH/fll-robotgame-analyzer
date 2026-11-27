"use client"
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Redirect({ active }) {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        router.push(localStorage.getItem("bestCaseScenario") != undefined ? (active ? active : pathname) : "/setup");
    }, []);
}
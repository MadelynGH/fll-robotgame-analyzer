"use client"
import MissionForm from "./MissionForm.js";
import { useState, useEffect } from "react";
import { Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";
import { missions } from "./missions.js";

const montserrat = Montserrat({
    weight: ["600"]
});

export default function LogRun() {
    const [formState, updateFormState] = useState({});
    const router = useRouter();
    useEffect(() => {
        updateFormState({});
    }, [])

    return (
        <>
            <MissionForm formState={formState} updateFormState={updateFormState} />
            <button onClick={() => {
                if (Object.keys(formState).length == Object.keys(missions).length) {
                    localStorage.setItem("loggedRuns", localStorage.getItem("loggedRuns") ? [...localStorage.getItem("loggedRuns"), formState] : [formState]);
                    updateFormState({});
                    router.push("/dashboard");
                } else {
                    alert("Please fill out all fields.");
                }
            }} className={montserrat.className}>Log</button>
        </>
    );
}
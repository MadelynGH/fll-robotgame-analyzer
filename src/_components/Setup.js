"use client"
import { useState } from "react";
import MissionForm from "./MissionForm.js";
import { useRouter } from "next/navigation";
import { Montserrat } from "next/font/google";
import { missions, missionsLength } from "./missions.js";

const montserrat = Montserrat({
    weight: ["600"]
});

export default function Setup() {
    const [formState, updateFormState] = useState({});
    const router = useRouter();

    return (
        <>
            <h3>Fill out what would happen if EVERYTHING went right.</h3>
            <MissionForm formState={formState} updateFormState={updateFormState} />
            <button onClick={() => {
                if (Object.keys(formState).length == missionsLength) {
                    localStorage.setItem("bestCaseScenario", JSON.stringify(formState));
                    localStorage.setItem("loggedRuns", JSON.stringify([]));
                    router.push("/dashboard");
                } else {
                    console.log(Object.keys(formState));
                    console.log(Object.keys(missionsLength));
                    alert("Please fill out all fields.");
                }
            }} className={montserrat.className}>Next</button>
        </>
    );
}
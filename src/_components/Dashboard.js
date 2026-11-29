"use client"
import { useEffect, useState } from "react";
import { Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";
import { missions } from "./missions.js";

const montserrat = Montserrat({
    weight: ["600"]
});

function RunDisplay({ loggedRuns }) {
    const [runCarouselState, updateRunCarouselState] = useState(0);
    
    return (
        <div style={{
            display: "flex",
            flexFlow: "row wrap",
            justifyContent: "center",
            alignItems: "space-evenly",
            border: "1px solid black",
            padding: "20px",
            width: "60%",
            height: "fit-content",
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: "10px"
        }}>
            {/* {JSON.stringify(loggedRuns[runCarouselState])} */}
            <h3 style={{width: "100%"}}>Run {runCarouselState + 1}</h3>
            <ul style={{lineHeight: "2"}}>
                {Object.keys(loggedRuns[runCarouselState]).map((item, index) => {
                    return (
                        <li style={{fontWeight: "600"}} key={index}>{item}: <span style={{fontWeight: "700"}}>{loggedRuns[runCarouselState][item]}</span></li>
                    );
                })}
            </ul>
            <div style={{width: "100%", height: "0"}}></div>
            <div>
                <button onClick={() => updateRunCarouselState((runCarouselState - 1) >= 0 ? ((runCarouselState - 1) % loggedRuns.length) : (loggedRuns.length - 1))}>{"←"}</button>
                <button onClick={() => updateRunCarouselState((runCarouselState + 1) % loggedRuns.length)}>{"→"}</button>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const [loggedRuns, updateLoggedRuns] = useState([]);
    const [bestCaseScenario, updateBestCaseScenario] = useState({});
    useEffect(() => {
        updateLoggedRuns(JSON.parse(localStorage.getItem("loggedRuns")));
        updateBestCaseScenario(JSON.parse(localStorage.getItem("bestCaseScenario")));
    }, []);
    const router = useRouter();

    function analyzeRuns() {
        // most reliable mission
        let reliabilityRecord = 0;
        let reliabilityScores = [];
        for (let item of Object.keys(bestCaseScenario)) {
            let reliability = 0;
            for (let run in loggedRuns) {
                if (loggedRuns[run][item] >= bestCaseScenario[item] && loggedRuns[run][item] && !loggedRuns[run][item].includes("Precision Tokens") && !loggedRuns[run][item].includes("Fragile Microhabitats")) {
                    reliability ++;
                }
            }
            if (reliability > reliabilityRecord) {
                reliabilityRecord = reliability;
            }
            reliabilityScores.push(reliability);
        }

        let mostReliableMissions = [];
        for (let item in Object.keys(bestCaseScenario)) {
            if (reliabilityScores[Object.keys(bestCaseScenario).findIndex((i) => i == Object.keys(bestCaseScenario)[item])] == reliabilityRecord) {
                mostReliableMissions.push(Object.keys(bestCaseScenario)[item]);
            }
        }

        return <ul>{mostReliableMissions.map((i, n) => <li key={n}>{i}</li>)}</ul>;
    }

    return (
        <>
            <button className={montserrat.className} onClick={() => router.push("/log-run")}>+ Log New Run</button>
            {loggedRuns && bestCaseScenario ? (loggedRuns.length > 0 ? <div style={{
                padding: "20px",
                border: "1px solid darkcyan",
                width: "fit-content",
                marginLeft: "auto",
                marginRight: "auto",
                borderRadius: "10px",
                marginTop: "20px",
                marginBottom: "20px"
            }}><h3>Most Reliable Mission Part(s):</h3>{analyzeRuns()}</div> : null) : null}
            {loggedRuns ? (loggedRuns.length > 0 ?
                <>
                    <RunDisplay loggedRuns={loggedRuns} />
                </>
            : <h3>No runs logged yet.</h3>) : null}
        </>
    );
}
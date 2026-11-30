"use client"
import { useEffect, useState } from "react";
import { Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";
import { missions, calculateScore } from "./missions.js";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const montserrat = Montserrat({
    weight: ["600"]
});

function calcMean(set) {
    let sum = 0;
    set.forEach(i => sum += i);
    
    return Math.round(sum / set.length);
}

function calcMedian(set) {
    let sortedSet = set.sort((a, b) => a > b ? 1 : (a < b ? -1 : 0));

    if (sortedSet.length % 2 == 1) {
        return sortedSet[Math.ceil(sortedSet.length/2)-1];
    } else {
        return calcMean([sortedSet[(sortedSet.length/2)-1], sortedSet[(sortedSet.length/2)]]);
    }
}

function calcMode(set) {
    const uniqueSet = [];
    set.forEach((i) => {
        !(uniqueSet.includes(i)) ? uniqueSet.push(i) : null;
    });

    let appearanceRecord = 0;
    const appearanceNumbers = [];
    uniqueSet.forEach((i) => {
        let appearances = set.filter(ii => i == ii).length;
        appearanceNumbers.push(appearances);
        appearances > appearanceRecord ? appearanceRecord = appearances : null;
    });

    let modes = [];
    appearanceNumbers.forEach((i, n) => i == appearanceRecord ? modes.push(uniqueSet[n]) : null)

    return modes.toString();
}

function RunCarousel({ loggedRuns }) {
    const [runCarouselState, updateRunCarouselState] = useState(0);
    
    return (
        <div style={{
            display: "flex",
            flexFlow: "column wrap",
            justifyContent: "center",
            alignItems: "space-evenly",
            border: "1px solid darkcyan",
            padding: "20px",
            width: "60%",
            height: "fit-content",
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: "10px"
        }}>
            <h3 style={{
                marginBottom: 0
            }}>Logged Runs:</h3>
            <div style={{
                borderTop: "1px solid gray",
                borderBottom: "1px solid gray",
                margin: "20px",
                padding: "20px",
                display: "flex",
                flexFlow: "row wrap",
                justifyContent: "space-between"
            }}>
                <button onClick={() => updateRunCarouselState((runCarouselState - 1) >= 0 ? ((runCarouselState - 1) % loggedRuns.length) : (loggedRuns.length - 1))} style={{
                    color: "navy",
                    boxShadow: "none",
                    background: "none",
                    border: "none",
                    fontSize: "2em"
                }}>{"←"}</button>
                <div style={{
                    width: "fit-content"
                }}>
                    <h4 style={{
                        marginTop: 0,
                        marginBottom: "10px",
                    }}>Run #{runCarouselState + 1}</h4>
                    <span style={{
                        marginTop: 0,
                        fontWeight: 700
                    }}><u>Score: {calculateScore(loggedRuns[runCarouselState])}</u><br /><span style={{fontSize: "0.6em"}}> (without HF and RR bonuses)</span></span>
                </div>
                <button onClick={() => updateRunCarouselState((runCarouselState + 1) % loggedRuns.length)} style={{
                    color: "navy",
                    boxShadow: "none",
                    background: "none",
                    border: "none",
                    fontSize: "2em"
                }}>{"→"}</button>
            </div>
            <ul style={{lineHeight: "2"}}>
                {Object.keys(loggedRuns[runCarouselState]).map((item, index) => {
                    return (
                        <li style={{fontWeight: "600"}} key={index}>{item}: <span style={{fontWeight: "700"}}>{loggedRuns[runCarouselState][item]}</span></li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function Dashboard() {
    const [loggedRuns, updateLoggedRuns] = useState([]);
    const [bestCaseScenario, updateBestCaseScenario] = useState({});
    const [maxScore, updateMaxScore] = useState(0);
    useEffect(() => {
        updateLoggedRuns(JSON.parse(localStorage.getItem("loggedRuns")));
        updateBestCaseScenario(JSON.parse(localStorage.getItem("bestCaseScenario")));
        updateMaxScore(localStorage.getItem("maxScore"));
    }, []);
    const router = useRouter();

    function analyzeRuns() {
        // most reliable mission
        let reliabilityRecord = 0;
        let negativeReliablilityRecord = null;
        let reliabilityScores = [];
        for (let item of Object.keys(bestCaseScenario)) {
            let reliability = 0;
            for (let run in loggedRuns) {
                if (loggedRuns[run][item] >= bestCaseScenario[item] && loggedRuns[run][item] && ((Object.keys(missions[item.split(" - ")[0]][item.split(" - ")[1]]).findIndex(i => i == loggedRuns[run][item])) != 0) && !(item.includes("Precision Tokens")) && !(item.includes("Fragile Microhabitats"))) {
                    reliability ++;
                }
            }
            if (reliability > reliabilityRecord) {
                reliabilityRecord = reliability;
            }
            if (((reliability < negativeReliablilityRecord || negativeReliablilityRecord == null) && ((Object.keys(missions[item.split(" - ")[0]][item.split(" - ")[1]]).findIndex(i => i == bestCaseScenario[item])) != 0)) && !(item.includes("Precision Tokens")) && !(item.includes("Fragile Microhabitats"))) {
                negativeReliablilityRecord = reliability;
            }
            reliabilityScores.push(reliability);
        }

        let mostReliableMissions = [];
        for (let item in Object.keys(bestCaseScenario)) {
            if ((reliabilityScores[Object.keys(bestCaseScenario).findIndex((i) => i == Object.keys(bestCaseScenario)[item])] == reliabilityRecord) && !(item.includes("Precision Tokens")) && !(item.includes("Fragile Microhabitats")))  {
                mostReliableMissions.push(Object.keys(bestCaseScenario)[item]);
            }
        }

        let leastReliableMissions = [];
        for (let item in Object.keys(bestCaseScenario)) {
            if ((reliabilityScores[Object.keys(bestCaseScenario).findIndex((i) => i == Object.keys(bestCaseScenario)[item])] == negativeReliablilityRecord) && ((Object.keys(missions[Object.keys(bestCaseScenario)[item].split(" - ")[0]][Object.keys(bestCaseScenario)[item].split(" - ")[1]]).findIndex(i => i == bestCaseScenario[Object.keys(bestCaseScenario)[item]])) != 0)) {
                leastReliableMissions.push(Object.keys(bestCaseScenario)[item]);
            }
        }

        return (
        <>
            <h3>Most Reliable Mission Task{mostReliableMissions.length > 1 ? "s" : ""}:</h3>
            <h4 style={{
                fontWeight: "600"
            }}>(these all worked {reliabilityRecord}/{loggedRuns.length} times)</h4>
            <ul style={{
                width: "fitContent",
                marginLeft: 0
            }}>{mostReliableMissions.map((i, n) => <li key={n}>{i}</li>)}</ul>

            <h3>Least Reliable Mission Task{leastReliableMissions.length > 1 ? "s" : ""}:</h3>
            <h4 style={{
                fontWeight: "600"
            }}>(these all worked {negativeReliablilityRecord}/{loggedRuns.length} times)</h4>
            <ul style={{
                width: "fitContent",
                marginLeft: 0
            }}>{leastReliableMissions.map((i, n) => <li key={n}>{i}</li>)}</ul>
        </>);
    }

    return (
        <>
            {(loggedRuns && bestCaseScenario && maxScore) ?
                <>
                    <button style={{
                        color: "darkred",
                        background: "none",
                        border: "none",
                        boxShadow: "none",
                        borderBottom: "1px solid darkred",
                        borderRadius: "0",
                        fontSize: "0.7em",
                        padding: "2px",
                        position: "fixed",
                        top: "10px",
                        right: "10px",
                        backgroundColor: "white"
                    }} className={montserrat.className} onClick={() => {
                        let confirmation = confirm("Are you sure you want to clear all your data? This includes all your logged runs and your best-case-scenario run data.")
                        if (confirmation == true) {
                            localStorage.clear();
                            router.push("/setup");
                        }
                    }}>Clear Everything</button>

                    <h3><u>Max Score: {maxScore}</u><br /><span style={{fontSize: "0.6em"}}> (including HF and RR bonuses)</span></h3>
                    
                    <button className={montserrat.className} onClick={() => router.push("/log-run")}>+ Log New Run</button>

                    <hr style={{
                        margin: "40px"
                    }} />
                    
                    {loggedRuns.length > 0 ?
                        <>
                            <div style={{
                                width: "50vw",
                                marginLeft: "auto",
                                marginRight: "auto",
                                padding: "20px",
                                border: "1px solid darkcyan",
                                borderRadius: "10px"
                            }}>
                                <Line data={{
                                    labels: loggedRuns.map((i, n) => `Run ${n + 1}`),
                                    "datasets": [
                                        {
                                            id: 1,
                                            label: "Score",
                                            data: loggedRuns.map(i => calculateScore(i)),
                                            borderColor: "darkcyan",
                                            backgroundColor: "white"
                                        }
                                    ]
                                }} options={{
                                    responsive: true,
                                    plugins: {
                                        title: {
                                            display: true,
                                            text: "All Run Scores (without HF and RR bonuses)"
                                        }
                                    },
                                    scales: {
                                        y: {
                                            min: 0,
                                            max: 530
                                        }
                                    }
                                }} />
                                <h4 style={{
                                    fontWeight: "600"
                                }}>Mean score: {calcMean(loggedRuns.map(i => calculateScore(i)))}</h4>
                                <h4 style={{
                                    fontWeight: "600"
                                }}>Median score: {calcMedian(loggedRuns.map(i => calculateScore(i)))}</h4>
                                <h4 style={{
                                    fontWeight: "600"
                                }}>Mode(s): {calcMode(loggedRuns.map(i => calculateScore(i)))}</h4>
                            </div>
                            <div style={{
                                padding: "20px",
                                border: "1px solid darkcyan",
                                width: "fit-content",
                                marginLeft: "auto",
                                marginRight: "auto",
                                borderRadius: "10px",
                                marginTop: "40px",
                                marginBottom: "40px"
                            }}>{analyzeRuns()}</div>
                            <RunCarousel loggedRuns={loggedRuns} />
                        </>
                    : <h3>No runs logged yet.</h3>}
                </>
            : null}
        </>
    );
}
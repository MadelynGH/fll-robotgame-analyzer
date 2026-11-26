"use client"
import { useState } from "react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import styles from "./styles.module.css";

export default function Setup() {
    const missions = {
        "Humongous Fungus": {
            "fully extended": {
                true: 20,
                false: 0
            }
        },
        "Leafcutter Frenzy": {
            "number of leaves in the nest, with ant touching the nest": {
                0: 0,
                1: 10,
                2: 20,
                3: 30,
                4: 40
            }
        }
    };
    
    const tempFormState = {};
    Object.keys(missions).forEach((i) => {
        Object.keys(missions[i]).forEach(ii => tempFormState[i.concat(ii)] = null);
    });
    const [formState, updateFormState] = useState(tempFormState);
    const router = useRouter();

    return (
        <>
            <h3>Fill out what would happen if ALL your missions worked.</h3>
            <Form>
                {[0].map(() => {
                let counter = -1;
                return Object.keys(missions).map((i, n) => {
                    return (
                        <div key={n} style={{
                            border: "1px solid black",
                            width: "fit-content",
                            marginLeft: "auto",
                            marginRight: "auto",
                            padding: "20px",
                            marginTop: "20px",
                            marginBottom: "20px",
                            borderRadius: "20px"
                        }}>
                            <h4>{i}</h4>
                            {Object.keys(missions[i]).map((ii, nn) => 
                                <div key={nn} className={styles.inputGroup}>
                                    <p style={{fontWeight: "600"}}>{ii}:</p>
                                    {Object.keys(missions[i][ii]).map((iii, nnn) => {counter ++; return (
                                        <div className={styles.inputGroup} key={nnn}>
                                            <label htmlFor={i.concat(ii.concat(iii))}>{iii}</label>
                                            <input type="radio" id={i.concat(ii.concat(iii))} name={i.concat(ii)} checked={formState[i.concat(ii)] == iii} onChange={e => {
                                                let tempFormState2 = {...formState};
                                                tempFormState2[i.concat(ii)] = iii;
                                                updateFormState(tempFormState2);
                                            }} />
                                        </div>
                                    )})}
                                </div>
                            )}
                        </div>
                    );
                })})}
            </Form>
            <button onClick={() => {
                document.cookie = `bestCaseScenario=${formState}`;
                router.push("/dashboard");
            }}>Next</button>
        </>
    );
}
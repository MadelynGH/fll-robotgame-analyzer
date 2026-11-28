import styles from "./MissionForm.module.css";
import { missions } from "./missions.js";
import Form from "next/form";

export default function MissionForm({ formState, updateFormState }) {
    return (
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
                            <div key={nn}>
                                <p style={{fontWeight: "600"}}>{ii}:</p>
                                {Object.keys(missions[i][ii]).map((iii, nnn) => {counter ++; return (
                                    <div className={styles.inputGroup} key={nnn}>
                                        <label htmlFor={i.concat(ii.concat(iii))}>{iii}</label>
                                        <input type="radio" id={i.concat(ii.concat(iii))} name={i.concat(ii)} checked={formState[i.concat(" - ".concat(ii))] == iii} onChange={e => {
                                            let tempFormState2 = {...formState};
                                            tempFormState2[i.concat(" - ".concat(ii))] = iii;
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
    );
}
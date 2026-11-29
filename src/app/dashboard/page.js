import Dashboard from "../../_components/Dashboard.js";
import Redirect from "../../_components/Redirect.js";

function calculateScore(run) {
    for (i of Object.keys(run)) {
        
    }
}

export default function Page() {
    return (
        <>
            <h2>Dashboard</h2>
            <Dashboard />
            <Redirect />
        </>
    );
}
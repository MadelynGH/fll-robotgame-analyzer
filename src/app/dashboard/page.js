import Dashboard from "../../_components/Dashboard.js";
import Redirect from "../../_components/Redirect.js";

export default function Page() {
    return (
        <>
            <h2 style={{
                fontSize: "1.7em"
            }}>Dashboard</h2>
            <Dashboard />
            <Redirect />
        </>
    );
}
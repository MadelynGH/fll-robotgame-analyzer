import Setup from "../../_components/Setup.js";
import Redirect from "../../_components/Redirect.js";

export default function Page() {
    return (
        <>
            <h2>Setup</h2>
            <Setup />
            <Redirect active="/dashboard" />
        </>
    );
}
import "./index.css";

import { Container } from "./components/Container";
import { ReactHookForm } from "./components/ReactHoodForm";
import { ReactHookFormZod } from "./components/ReactHoodFormZod";
import { TraditionalForm } from "./components/TraditionalFrom";

function App() {
    return (
        <>
            <Container>
                <ReactHookFormZod />
            </Container>
        </>
    );
}

export default App;

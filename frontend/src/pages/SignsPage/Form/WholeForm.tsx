import { useState } from "react"
import "./WholeForm.css"
import type { ISign } from "@src/models/sign.model"
import SignStep from "./SignStep"

interface Props {
    closeForm: () => void
}

function WholeForm({ closeForm }: Props): React.JSX.Element {
    const stepsNames = ['ZNAK', 'FILMY', 'SŁOWA I ZNACZENIA', 'ŹRÓDŁA']
    const [sign, setSign] = useState<ISign | undefined>(undefined)

    return (
        <div className="wholeFormContainer">
            <div className="wholeForm">
                <div className="formTabs">
                    {stepsNames.map((s, k) => <div key={k}>{k+1}.{s} {stepsNames.length > k+1 ? ">>>" : ""}</div>)}
                </div>
                <div className="formItem">
                    <SignStep sign={sign} setSign={setSign} closeForm={closeForm}/>
                </div>
            </div>
        </div>
    )
}

export default WholeForm

import { useMemo, useState } from "react"
import "./WholeForm.css"
import type { ISign } from "@src/models/sign.model"
import SignStep from "./Steps/SignStep"
import MediaStep from "./Steps/MediaStep"
import type { IMedia } from "@src/models/media.model"

interface Props {
    closeForm: () => void
}

function WholeForm({ closeForm }: Props): React.JSX.Element {
    const stepsNames = ['ZNAK', 'FILMY', 'SŁOWA I ZNACZENIA', 'ŹRÓDŁA']
    const [activeStepNum, setActiveStepNum] = useState<number>(0)
    const [sign, setSign] = useState<Partial<ISign>>({})
    const [media, setMedia] = useState<IMedia[] | undefined>(undefined)
    
    function saveSign(updatedValues: Partial<ISign>) {
        setSign(prevState => {return {...prevState, ...updatedValues}});
    }

    function changeStep(move: 'next' | 'previous') {
        let moveNum = 0

        if (move === 'next') moveNum = 1
        else if (move === 'previous') moveNum = -1
        
        setActiveStepNum(activeStepNum + moveNum)
    }
    
    const currentStepContainer = useMemo(() => {
        if (stepsNames[activeStepNum] === 'ZNAK') return <SignStep initialSign={sign} saveSign={saveSign} closeForm={closeForm} changeStep={changeStep}/>
        else if (stepsNames[activeStepNum] === 'FILMY') return <MediaStep media={media} setMedia={setMedia} closeForm={closeForm} changeStep={changeStep}/>
    }, [activeStepNum, sign, media]);

    return (
        <div className="wholeFormContainer">
            <div className="wholeForm">
                <div className="formTabs">
                    {stepsNames.map((s, k) => <div key={k}>{k+1}.{s} {stepsNames.length > k+1 ? ">>>" : ""}</div>)}
                </div>
                <div className="formItem">
                    {currentStepContainer}
                </div>
            </div>
        </div>
    )
}

export default WholeForm

import { useMemo, useReducer, useState } from "react"
import "./WholeForm.css"
import { emptyDetailedSign, type ISign, type ISignDetailed } from "@src/models/sign.model"
import SignStep from "./Steps/SignStep"
import MediaStep from "./Steps/MediaStep"

type FormState = ISignDetailed;
type Action =
  | { type: "addSign"; value: ISign; }
  | { type: "saveSign"; value: Partial<FormState>; }
  | { type: "reset"; value: FormState; };

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "addSign":
      return {...state, ...action.value};
    case "saveSign":
      return {...state, ...action.value};
    default:
      return state;
  }
}

interface Props {
    initialSign?: ISignDetailed
    closeForm: () => void
}

function WholeForm({ initialSign = emptyDetailedSign, closeForm }: Props): React.JSX.Element {
    const stepsNames = ['ZNAK', 'FILMY', 'SŁOWA I ZNACZENIA', 'ŹRÓDŁA']
    const [activeStepNum, setActiveStepNum] = useState<number>(0)
    const [sign, dispatch] = useReducer(reducer, initialSign);

    // function saveSign(updatedValues: Partial<ISign>) {
    //     dispatch({ type: "saveSign", value: {...sign, ...updatedValues}})
    // }

    function addSign(newSign: ISign) {
        dispatch({ type: "addSign", value: newSign})
    }

    function saveSign(updatedValues: Partial<ISign>) {
       dispatch({ type: "saveSign", value: updatedValues})
    }

    function changeStep(move: 'next' | 'previous') {
        let moveNum = 0

        if (move === 'next') moveNum = 1
        else if (move === 'previous') moveNum = -1
        
        setActiveStepNum(activeStepNum + moveNum)
    }
    
    const currentStepContainer = useMemo(() => {
        if (stepsNames[activeStepNum] === 'ZNAK') return <SignStep signId={sign.id} initialSign={sign} addSign={addSign} saveSign={saveSign} changeStep={changeStep}/>
        // else if (stepsNames[activeStepNum] === 'FILMY') return <MediaStep media={sign.media} setMedia={setMedia} changeStep={changeStep}/>
    }, [activeStepNum, sign]);

    return (
        <div className="wholeFormContainer">
            <div className="wholeForm">
                <div className="formTabs">
                    {stepsNames.map((s, k) => <div key={k}>{k+1}.{s} {stepsNames.length > k+1 ? ">>>" : ""}</div>)}
                    <a onClick={closeForm}>X</a>
                </div>
                <div className="formItem">
                    {currentStepContainer}
                </div>
            </div>
        </div>
    )
}

export default WholeForm

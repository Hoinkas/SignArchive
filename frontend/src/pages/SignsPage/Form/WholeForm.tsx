import { useCallback, useMemo, useReducer, useState } from "react"
import "./WholeForm.css"
import { emptyDetailedSign, type ISignAttached, type ISignDetailed } from "@src/models/sign.model"
import SignStep from "./Steps/SignStep"
import MediaStep from "./Steps/MediaStep";
import type { IMediaAttached } from "@src/models/media.model";

type FormState = ISignDetailed;
type Action =
  | { type: "addSign"; value: ISignAttached; }
  | { type: "saveSign"; value: Partial<FormState>; }
  | { type: "addMedia"; value: IMediaAttached; }
  | { type: "reset"; value: FormState; };

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "addSign":
      return {...state, ...action.value};
    case "saveSign":
      return {...state, ...action.value};
    case "addMedia":
        return {...state, media: [...state.media, action.value] }
    default:
      return state;
  }
}

interface Props {
    initialSign?: ISignDetailed
    closeForm: () => void
}

const stepsNames = ['ZNAK', 'FILMY', 'SŁOWA I ZNACZENIA', 'ŹRÓDŁA']

function WholeForm({ initialSign = emptyDetailedSign, closeForm }: Props): React.JSX.Element {
    const [activeStepNum, setActiveStepNum] = useState<number>(0)
    const [sign, dispatch] = useReducer(reducer, initialSign);

    function addSign(newSign: ISignAttached) {
        dispatch({ type: "addSign", value: newSign})
    }

    function saveSign(updatedValues: Partial<ISignAttached>) {
       dispatch({ type: "saveSign", value: updatedValues})
    }

    function addMedia(newMedia: IMediaAttached) {
        dispatch({ type: "addMedia", value: newMedia})
    }

    const changeStep = useCallback((move: 'next' | 'previous') => {
        let moveNum = 0

        if (move === 'next') moveNum = 1
        else if (move === 'previous') moveNum = -1
        
        setActiveStepNum(activeStepNum + moveNum)
    },[activeStepNum])
    
    const currentStepContainer = useMemo(() => {
        if (stepsNames[activeStepNum] === 'ZNAK') return <SignStep signId={sign.id} initialSign={sign} addSign={addSign} saveSign={saveSign} changeStep={changeStep}/>
        else if (stepsNames[activeStepNum] === 'FILMY') return <MediaStep media={sign.media} addMedia={addMedia} changeStep={changeStep}/>
    }, [activeStepNum, changeStep, sign]);

    return (
        <div className="wholeFormContainer">
            <div className="wholeForm">
                <div className="formTabs">
                    {stepsNames.map((s, k) => <div key={k}>{k+1}.{s} {stepsNames.length > k+1 ? ">>>" : ""}</div>)}
                    <a onClick={closeForm}>x</a>
                </div>
                <div className="formItem">
                    {currentStepContainer}
                </div>
            </div>
        </div>
    )
}

export default WholeForm

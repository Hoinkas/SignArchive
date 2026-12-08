import { useMemo, useReducer, useState } from "react"
import "../WholeForm.css"
import { emptySign, type ISign } from "@src/models/sign.model"
import { padUniqueSignNumber } from "@src/utils/padUniqueNumber"
import { getFormChanges } from "@src/utils/getFormChanges"
import { signApi } from "@src/services/sign.api"

type FormState = ISign;
type Action =
    | { type: "changeNotes"; value: string; }
    | { type: "reset"; value: FormState; };

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "changeNotes":
      return {...state, notes: action.value};
    case "reset":
      return action.value;
    default:
      return state;
  }
}

interface Props {
    signId?: string;
    initialSign?: ISign;
    changeStep: (move: "next" | "previous") => void;
    addSign: (newSign: ISign) => void;
    saveSign: (updatedValues: Partial<ISign>) => void;
}

function SignStep(props: Props): React.JSX.Element {
    const { signId, initialSign = emptySign, changeStep, addSign, saveSign } = props;

    const [saving, setSaving] = useState<boolean>(false)
    const [sign, dispatch] = useReducer(reducer, initialSign);

    function resetInputs() {
        dispatch({ type: "reset", value: initialSign });
    }

    function saveChanges() {
        setSaving(true)

        console.log(signId)

        if (!signId) {
            signApi.create(sign)
                .then(data => addSign(data))
                .catch(err => console.error(err))
                .finally(() => setSaving(false))
        } else {
            const changes = getFormChanges(initialSign, sign);

            console.log('signId', signId)
            signApi.update(signId, changes)
                .then(_ => saveSign({...sign, ...changes}))
                .catch(err => console.error(err))
                .finally(() => setSaving(false))
        }
    }

    function moveToNextStep() {
        changeStep('next')
    }

    const wereAnyChangesMade = useMemo(() => {
        const changes = getFormChanges(initialSign, sign);
        return Object.keys(changes).length > 0;
    }, [initialSign, sign]);

    const isNextStepAllowed = !!(initialSign?.notes)

    const uniqueNumber = useMemo(() => {
        return sign.uniqueNumber != '' ? padUniqueSignNumber(sign.uniqueNumber) : 'Brak'
    }, [sign])

    return (
        <form method="post">
            <div className="formItems">
                <label>
                    UNIKALNY NUMER: {uniqueNumber}
                </label>
                <label>
                    NOTATKI:
                    <input
                        value={sign?.notes ?? ""}
                        onChange={(event) => dispatch({ type: "changeNotes", value: event.target.value })}
                    />
                </label>
            </div>
            <div className="formButtons">
                {wereAnyChangesMade && (
                    <button type="button" className="secondary" onClick={resetInputs}>
                        Anuluj zmiany
                    </button>
                )}
                {wereAnyChangesMade && (
                    <button type="button" onClick={saveChanges}>
                        Zapisz zmiany
                    </button>
                )}
                <button type="button" className="secondary" disabled={!isNextStepAllowed} onClick={moveToNextStep}>
                    Przejdź dalej
                </button>
            </div>
        </form>
    );
}
export default SignStep;
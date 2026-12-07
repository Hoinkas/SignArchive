import { useMemo, useReducer } from "react"
import "../WholeForm.css"
import type { ISign } from "@src/models/sign.model"
import { padUniqueSignNumber } from "@src/utils/padUniqueNumber"
import { getFormChanges } from "@src/utils/getFormChanges"

type FormState = Partial<ISign>;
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
  initialSign?: Partial<ISign>;
  closeForm: () => void;
  changeStep: (move: "next" | "previous") => void;
  saveSign: (updatedValues: Partial<ISign>) => void;
}

function SignStep(props: Props): React.JSX.Element {
    const { initialSign = {}, closeForm, changeStep, saveSign } = props;
    console.log('initial', initialSign)

    const [sign, dispatch] = useReducer(reducer, initialSign);
    const uniqueNumber = "1";

    function resetInputs() {
        dispatch({ type: "reset", value: initialSign });
    }

    function saveChanges() {
        saveSign({ ...sign, uniqueNumber });
    }

    function moveToNextStep() {
        changeStep('next')
    }

    const wereAnyChangesMade = useMemo(() => {
        const changes = getFormChanges(initialSign, sign);
        return Object.keys(changes).length > 0;
    }, [initialSign, sign]);

    const isNextStepAllowed = !!(sign.notes)

    return (
        <form method="post">
            <div className="formItems">
                <label>
                    Unikalny numer: {padUniqueSignNumber(sign.uniqueNumber ?? uniqueNumber)}
                </label>
                <label>
                    Notatki:
                    <input
                        value={sign.notes ?? ""}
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
                <button type="button" className="secondary" onClick={closeForm}>
                    Zamknij
                </button>
                <button type="button" className="secondary" disabled={!isNextStepAllowed} onClick={moveToNextStep}>
                    Przejdź dalej
                </button>
            </div>
        </form>
    );
}
export default SignStep;
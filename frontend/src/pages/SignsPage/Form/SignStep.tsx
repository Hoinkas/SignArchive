import { useState, type Dispatch, type SetStateAction } from "react"
import "./WholeForm.css"
import type { ISign } from "@src/models/sign.model"
import { padUniqueSignNumber } from "@src/utils/padUniqueNumber"
import { getFormChanges } from "@src/utils/getFormChanges"

interface Props {
    sign: ISign | undefined
    setSign: Dispatch<SetStateAction<ISign | undefined>>
    closeForm: () => void
}

function SignStep({ sign, setSign, closeForm }: Props): React.JSX.Element {
    const uniqueNumber = '1';
    const [notes, setNotes] = useState<string | undefined>(sign?.notes)

    function resetInputs() {
        setNotes(sign?.notes)
    }

    function saveSign() {
        setSign({...sign, uniqueNumber, notes})
    }

    const wereAnyChangesMade = () => {
        const changes = getFormChanges(sign ?? {}, {...sign, notes})
        return Object.keys(changes).length !== 0
    }

    return (
        <form method="post">
            <div className="formItems">
                <label>
                    Unikalny numer: {padUniqueSignNumber(sign?.uniqueNumber ?? uniqueNumber)}
                </label>
                <label>
                    Notatki: 
                    <input 
                        value={notes ?? sign?.notes ?? ''}
                        onChange={e => setNotes(e.target.value)}
                    />
                </label>
            </div>
            <div className="formButtons">
                {wereAnyChangesMade() && <button type="button" className="secondary" onClick={resetInputs}> Anuluj zmiany </button>}
                {wereAnyChangesMade() && <button type="submit" className="secondary" onClick={saveSign}> Zapisz zmiany </button>}
                <button type="button" className="secondary" onClick={closeForm}> Zamknij </button>
                <button type="button" className="secondary"> Przejdź dalej </button>
            </div>
        </form>
    )
}

export default SignStep

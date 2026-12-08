import { useState, type Dispatch, type SetStateAction } from "react"
import "../WholeForm.css"
import type { IMedia } from "@src/models/media.model"
import MediaStepItem from "./MediaStepItem"

interface Props {
    media: IMedia[]
    setMedia: Dispatch<SetStateAction<IMedia[]>>
    changeStep(move: "next" | "previous"): void
}

function MediaStep({ media, setMedia, changeStep }: Props): React.JSX.Element {
    const [videoFile, setVideoFile] = useState<File | undefined>(undefined)

    function moveToPreviousStep() {
        changeStep('previous')
    }

    function moveToNextStep() {
        changeStep('next')
    }

    return (
        <form method="post">
            <div className="formItems">
                <div style={{height: '80px', width: '100%', background: 'black'}}>Add media</div>
                {media.map(m => <MediaStepItem media={m} setMedia={function (value: SetStateAction<IMedia[]>): void {
                    throw new Error("Function not implemented.")
                } } closeForm={function (): void {
                    throw new Error("Function not implemented.")
                } }/>)}
            </div>
            <div className="formButtons">
                <button type="button" className="secondary" onClick={moveToPreviousStep}>Cofnij się</button>
                <button type="button" className="secondary" onClick={moveToNextStep}>Przejdź dalej</button>
            </div>
        </form>
    )
}

export default MediaStep

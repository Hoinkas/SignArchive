import { useState } from "react"
import "../WholeForm.css"
import { emptyMedia, type IMediaAttached } from "@src/models/media.model"
import MediaStepItem from "./MediaStepItem"

interface Props {
    media: IMediaAttached[]
    addMedia(newMedia: IMediaAttached): void
    changeStep(move: "next" | "previous"): void
}

function MediaStep({ media, addMedia, changeStep }: Props): React.JSX.Element {
    const [createNewMedia, setCreateNewMedia] = useState<boolean>(false)

    function moveToPreviousStep() {
        changeStep('previous')
    }

    function moveToNextStep() {
        changeStep('next')
    }

    return (
        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
            <div className="formItems">
                {createNewMedia
                    ? <div className="addItemBox" style={{height: '120px'}} onClick={() => setCreateNewMedia(true)}>+</div>
                    : <MediaStepItem initialMedia={emptyMedia} addMedia={addMedia}/>
                }
                {media.map(m => <MediaStepItem mediaId={m.id} initialMedia={m} addMedia={addMedia}/>)}
            </div>
            <div className="formButtons">
                <button type="button" className="secondary" onClick={moveToPreviousStep}>Cofnij się</button>
                <button type="button" className="secondary" onClick={moveToNextStep}>Przejdź dalej</button>
            </div>
        </div>
    )
}

export default MediaStep

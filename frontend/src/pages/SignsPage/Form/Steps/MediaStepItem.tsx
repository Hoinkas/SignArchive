import { useReducer, useRef, useState } from "react"
import "../WholeForm.css"
import { emptyMedia, type IMedia, type IMediaAttached, type IMediaToDB } from "@src/models/media.model"
import { mediaApi } from "@src/services/media.api";

type FormState = IMediaToDB;
type Action =
    | { type: "changeVideoFile"; value: File | undefined; }
    | { type: "changeThumbnailFile"; value: File | undefined; }
    | { type: "changeDescription"; value: string; }
    | { type: "changeSigningPerson"; value: string; }
    | { type: "changeVideoSource"; value: string; }
    | { type: "reset"; value: FormState; };

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "changeVideoFile":
        console.log(action.value)
      return {...state, videoFile: action.value};
    case "changeThumbnailFile":
      return {...state, thumbnailFile: action.value};
    case "changeDescription":
      return {...state, description: action.value};
    case "changeSigningPerson":
      return {...state, signingPerson: action.value};
    case "changeVideoSource":
      return {...state, videoSource: action.value};
    case "reset":
      return action.value;
    default:
      return state;
  }
}

interface Props {
    mediaId?: string
    initialMedia: IMedia
    addMedia(newMedia: IMediaAttached): void
}

function MediaStepItem(props: Props): React.JSX.Element {
    const { mediaId, initialMedia = emptyMedia, addMedia } = props;
    const [media, dispatch] = useReducer(reducer, initialMedia);
    const [saving, setSaving] = useState<boolean>(false)
    const inputVideoRef = useRef<HTMLInputElement>(null)
    const inputMediaRef = useRef<HTMLInputElement>(null)

    function resetInputs() {
        dispatch({ type: "reset", value: initialMedia });
    }

    function saveChanges() {
        setSaving(true)

        if (!mediaId) {
            mediaApi.create(media)
                .then(data => addMedia(data))
                .catch(err => console.error(err))
                .finally(() => {
                    resetInputs()
                    setSaving(false)
                })
        }
        // else {
        //     const changes = getFormChanges(initialSign, sign);

        //     signApi.update(signId, changes)
        //         .then(() => saveSign({...sign, ...changes}))
        //         .catch(err => console.error(err))
        //         .finally(() => setSaving(false))
        // }
    }

    // const wereAnyChangesMade = () => {
    //     const changes = getFormChanges(media ?? {}, {...media, videoUrl, description})
    //     return Object.keys(changes).length !== 0
    // }

    const hasVideoFile = !!(media.videoFile)
    const hasThumbnailFile = !!(media.thumbnailFile)

    return (
        <form method="post">
            <div className="formItems">
                <label>
                    PLIK WIDEO: 
                    <button
                        type="button"
                        className={`fileInput`}
                        onClick={() => inputVideoRef.current?.click()}
                    >
                        <span style={{ color: hasVideoFile ? 'inherit' : 'var(--text-muted)' }}>
                            {media.videoFile?.name ?? 'Wybierz plik wideo'}
                        </span>
                    </button>
                    <input
                        ref={inputVideoRef}
                        type="file"
                        accept="video/*"
                        style={{ display: 'none' }}
                        onChange={(event) => dispatch({ type: "changeVideoFile", value: event.target.files?.[0] })}
                    />
                </label>
                <label>
                    PLIK MINIATURY: 
                    <button
                        type="button"
                        className={`fileInput`}
                        onClick={() => inputMediaRef.current?.click()}
                    >
                        <span style={{ color: hasThumbnailFile ? 'inherit' : 'var(--text-muted)' }}>
                            {media.thumbnailFile?.name ?? 'Wybierz plik miniatury'}
                        </span>
                    </button>
                    <input
                        ref={inputMediaRef}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(event) => dispatch({ type: "changeThumbnailFile", value: event.target.files?.[0] })}
                    />
                </label>
                <label>
                    OPIS FILMU:
                    <input 
                        value={media.description ?? ''}
                        onChange={(event) => dispatch({ type: "changeDescription", value: event.target.value })}
                    />
                </label>
                <label>
                    OSOBA MIGAJĄCA: 
                    <input 
                        value={media.signingPerson ?? ''}
                        onChange={(event) => dispatch({ type: "changeSigningPerson", value: event.target.value })}
                    />
                </label>
                <label>
                    ŹRÓDŁO FILMU: 
                    <input 
                        value={media.videoSource ?? ''}
                        onChange={(event) => dispatch({ type: "changeVideoSource", value: event.target.value })}
                    />
                </label>
            </div>
            <div className="formButtons">
                <button type="button" className="secondary" onClick={resetInputs}>Usuń</button>
                <button type="button" className="secondary" onClick={resetInputs}>Zresetuj</button>
                <button type="button" className="secondary" onClick={saveChanges}>Zapisz</button>
            </div>
        </form>
    )
}

export default MediaStepItem

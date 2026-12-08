import { useRef, useState, type Dispatch, type SetStateAction } from "react"
import "../WholeForm.css"
import type { IMedia } from "@src/models/media.model"

interface Props {
    media: Partial<IMedia>
    setMedia: Dispatch<SetStateAction<Partial<IMedia>>>
    closeForm: () => void
}

function MediaStepItem({ media, setMedia, closeForm }: Props): React.JSX.Element {
    const [videoFile, setVideoFile] = useState<File | undefined>(undefined)
    const [thumbnailFile, setThumbnailFile] = useState<File | undefined>(undefined)
    const [description, setDescription] = useState<string | undefined>(media?.description)
    const [signingPerson, setSigningPerson] = useState<string | undefined>(media?.signingPerson)
    const [videoSource, setVideSource] = useState<string | undefined>(media?.videoSource)

    function resetInputs() {
        // setVideoFile(media.vide)
        // setDescription(media.description)
    }

    function saveChanges() {
        // if (videoUrl === undefined || description === undefined) return
        // setMedia({...media, videoUrl, description})
    }

    // const wereAnyChangesMade = () => {
    //     const changes = getFormChanges(media ?? {}, {...media, videoUrl, description})
    //     return Object.keys(changes).length !== 0
    // }

    const inputRef = useRef<HTMLInputElement>(null)

    const videoFileName = videoFile?.name ?? media?.videoUrl ?? 'Wybierz plik wideo'
    const thumbnailFileName = thumbnailFile?.name ?? media?.thumbnailUrl ?? 'Wybierz plik miniatury'
    const hasVideoFile = !!(videoFile)
    const hasThumbnailFile = !!(thumbnailFile)

    return (
        <form method="post">
            <div className="formItems">
                <label>
                    Plik Wideo: 
                    <button
                        type="button"
                        className={`fileInput`}
                        onClick={() => inputRef.current?.click()}
                    >
                        <span style={{ color: hasVideoFile ? 'inherit' : 'var(--text-muted)' }}>{videoFileName}</span>
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="video/*,image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => setVideoFile(e.target.files?.[0] ?? undefined)}
                    />
                </label>
                <label>
                    Plik miniatury: 
                    <button
                        type="button"
                        className={`fileInput`}
                        onClick={() => inputRef.current?.click()}
                    >
                        <span style={{ color: hasThumbnailFile ? 'inherit' : 'var(--text-muted)' }}>{thumbnailFileName}</span>
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="video/*,image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => setThumbnailFile(e.target.files?.[0] ?? undefined)}
                    />
                </label>
                <label>
                    Opis filmu: 
                    <input 
                        value={description ?? ''}
                        onChange={e => setDescription(e.target.value)}
                    />
                </label>
                <label>
                    Osoba migająca: 
                    <input 
                        value={signingPerson ?? ''}
                        onChange={e => setSigningPerson(e.target.value)}
                    />
                </label>
                <label>
                    Źródło filmu: 
                    <input 
                        value={videoSource ?? ''}
                        onChange={e => setVideSource(e.target.value)}
                    />
                </label>
            </div>
            <div className="formButtons">
                <button type="button" className="secondary" onClick={closeForm}>Zamknij</button>
                <button type="button" className="secondary">Przejdź dalej</button>
            </div>
        </form>
    )
}

export default MediaStepItem

import { useRef, useState } from 'react'

function UploadIcon() {
    return (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v12" />
            <path d="M8 8l4-4 4 4" />
            <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
    )
}

interface SpotifyFileDropProps {
    onFile?: (file: File) => void
}

export default function SpotifyFileDrop({ onFile }: SpotifyFileDropProps) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [dragging, setDragging] = useState(false)
    const [file, setFile] = useState<File | null>(null)

    function handleFile(f: File) {
        setFile(f)
        onFile?.(f)
    }

    function onDragOver(e: React.DragEvent) {
        e.preventDefault()
        setDragging(true)
    }

    function onDragLeave() {
        setDragging(false)
    }

    function onDrop(e: React.DragEvent) {
        e.preventDefault()
        setDragging(false)
        const dropped = e.dataTransfer.files[0]
        if (dropped?.name.endsWith('.zip')) handleFile(dropped)
    }

    function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const selected = e.target.files?.[0]
        if (selected) handleFile(selected)
    }

    return (
        <div
            onClick={() => inputRef.current?.click()}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-colors mt-3
                ${dragging
                    ? 'border-ink bg-parchment-dark/30 text-ink'
                    : 'border-ink-faded text-ink-faded hover:border-ink-soft hover:text-ink-soft'
                }`}
        >
            <input
                ref={inputRef}
                type="file"
                accept=".zip"
                className="hidden"
                onChange={onInputChange}
            />
            <UploadIcon />
            {file ? (
                <div className="text-sm text-ink font-medium">{file.name}</div>
            ) : (
                <>
                    <div className="text-m text-ink font-medium">Drop your ZIP here</div>
                    <div className="text-xs">or click to browse</div>
                </>
            )}
        </div>
    )
}

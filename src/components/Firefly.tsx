import '../styles/components/Insects.css'

interface FireflyProps {
    startX: number
    startY: number
    floatDuration: number
    floatDelay: number
}

export function Firefly({ startX, startY, floatDuration, floatDelay }: FireflyProps) {
    return (
        <div
            className="firefly"
            style={{
                '--start-x': `${startX}%`,
                '--start-y': `${startY}%`,
                '--float-duration': `${floatDuration}s`,
                '--float-delay': `${floatDelay}s`,
            } as React.CSSProperties}
        />
    )
}

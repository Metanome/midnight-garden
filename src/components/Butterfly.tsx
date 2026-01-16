import '../styles/components/Insects.css'

interface ButterflyProps {
    colorClass?: string
    pathClass?: string
    flightDuration?: number
    flightDelay?: number
}

export function Butterfly({
    colorClass = '',
    pathClass = '',
    flightDuration = 20,
    flightDelay = 0
}: ButterflyProps) {
    return (
        <div
            className={`butterfly ${colorClass} ${pathClass}`}
            style={{
                '--flight-duration': `${flightDuration}s`,
                '--flight-delay': `${flightDelay}s`,
            } as React.CSSProperties}
        >
            <div className="butterfly-wings">
                <div className="wing left" />
                <div className="wing right" />
            </div>
            <div className="butterfly-body" />
        </div>
    )
}

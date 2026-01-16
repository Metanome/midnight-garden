interface DragonflyProps {
    flightDuration?: number
    flightDelay?: number
}

export function Dragonfly({ flightDuration = 18, flightDelay = 0 }: DragonflyProps) {
    return (
        <div
            className="dragonfly"
            style={{
                '--flight-duration': `${flightDuration}s`,
                '--flight-delay': `${flightDelay}s`,
            } as React.CSSProperties}
        >
            <div className="dragonfly-body" />
            <div className="dragonfly-wings">
                <div className="dragonfly-wing left-top" />
                <div className="dragonfly-wing right-top" />
                <div className="dragonfly-wing left-bottom" />
                <div className="dragonfly-wing right-bottom" />
            </div>
        </div>
    )
}

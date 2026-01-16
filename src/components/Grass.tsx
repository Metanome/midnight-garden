import { randomRange } from '../utils/random'

export function Grass() {
    return (
        <>
            {/* Top grass layer - at the top edge of ground */}
            {Array.from({ length: 200 }).map((_, i) => {
                const height = randomRange(15, 55)
                const width = randomRange(3, 6)
                return (
                    <div
                        key={`top-${i}`}
                        className="grass-blade"
                        style={{
                            left: `${(i / 200) * 100 + randomRange(-1, 1)}%`,
                            height: `${height}px`,
                            width: `${width}px`,
                            animationDelay: `${randomRange(0, 2)}s`,
                            animationDuration: `${randomRange(2.5, 4)}s`,
                        }}
                    />
                )
            })}

            {/* Middle grass tufts - scattered across the ground */}
            {Array.from({ length: 350 }).map((_, i) => {
                const height = randomRange(8, 28)
                const width = randomRange(2, 4)
                const topPosition = randomRange(5, 85)
                return (
                    <div
                        key={`mid-${i}`}
                        className="grass-tuft"
                        style={{
                            left: `${randomRange(0, 100)}%`,
                            top: `${topPosition}%`,
                            height: `${height}px`,
                            width: `${width}px`,
                            animationDelay: `${randomRange(0, 2)}s`,
                        }}
                    />
                )
            })}
        </>
    )
}

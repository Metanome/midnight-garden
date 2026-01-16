import { randomRange, randomElement } from '../utils/random'

export function TinyFlowers() {
    return (
        <>
            {Array.from({ length: 60 }).map((_, i) => {
                const stemHeight = randomRange(15, 40)
                // Use integer sizes to avoid sub-pixel rendering circularity issues
                const size = Math.floor(randomRange(4, 9))
                // varied palette: white, light blue, lavender, soft pink, peach
                const colors = ['#ffffff', '#add8e6', '#e6e6fa', '#ffb7b2', '#ffdac1']
                const color = randomElement(colors)

                return (
                    <div
                        key={`tiny-${i}`}
                        className="grass-flower"
                        style={{
                            left: `${randomRange(0, 100)}%`,
                            top: `${randomRange(20, 95)}%`, // Position on ground
                            height: `${stemHeight}px`,
                            animationDelay: `${randomRange(0, 3)}s`,
                            '--glow-color': color,
                            '--head-size': `${size}px`,
                        } as React.CSSProperties}
                    />
                )
            })}
        </>
    )
}

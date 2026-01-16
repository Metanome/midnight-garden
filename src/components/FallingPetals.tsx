import { randomElement, randomRange } from '../utils/random'
import '../styles/components/FallingPetals.css'

// Falling petals from flowers
const petalColors = ['blue', 'cyan', 'periwinkle', 'pink']

function generatePetals() {
    const petals: Array<{
        color: string
        startX: number
        fallDuration: number
        fallDelay: number
    }> = []

    for (let i = 0; i < 15; i++) {
        petals.push({
            color: randomElement(petalColors),
            startX: randomRange(5, 95),
            fallDuration: randomRange(8, 14),
            fallDelay: randomRange(0, 10),
        })
    }

    return petals
}

const petals = generatePetals()

export function FallingPetals() {
    return (
        <>
            {petals.map((petal, i) => (
                <div
                    key={i}
                    className={`falling-petal ${petal.color}`}
                    style={{
                        '--start-x': `${petal.startX}%`,
                        '--fall-duration': `${petal.fallDuration}s`,
                        '--fall-delay': `${petal.fallDelay}s`,
                    } as React.CSSProperties}
                />
            ))}
        </>
    )
}

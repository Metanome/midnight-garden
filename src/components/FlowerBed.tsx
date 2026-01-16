import { Flower } from './Flower'
import { randomElement, randomRange, randomInt, coinFlip } from '../utils/random'

// Blue flower varieties (priority)
const blueVariants = [
    'royal-blue', 'cornflower', 'cyan-glow', 'midnight',
    'periwinkle', 'sky-blue', 'deep-sapphire', 'steel-blue', 'dodger-blue'
]

// Other varieties (fewer)
const otherVariants = ['lavender', 'soft-pink', 'peach', 'soft-yellow', 'creamy-white', 'coral-pink']

function generateFlowers() {
    const flowers: Array<{
        variant: string
        stemHeight: number
        headSize: number
        swayDuration: number
        swayDelay: number
        bloomDelay: number
        petalCount: number
        flowerType: 'daisy' | 'rose' | 'tulip' | 'pom' | 'dahlia'
        x: number // 0-100% left
        y: number // 0-100% depth (bottom position)
    }> = []

    // Create 32 flowers total for a fuller garden
    for (let i = 0; i < 32; i++) {
        // 1. Determine flower type FIRST
        // Distribute flower types: 40% daisy, 20% rose, 20% tulip, 10% dahlia, 10% pom
        const typeRandom = Math.random()
        let flowerType: 'daisy' | 'rose' | 'tulip' | 'pom' | 'dahlia'

        if (typeRandom < 0.40) flowerType = 'daisy'
        else if (typeRandom < 0.60) flowerType = 'rose'
        else if (typeRandom < 0.80) flowerType = 'tulip'
        else if (typeRandom < 0.90) flowerType = 'dahlia'
        else flowerType = 'pom'

        // 2. Determine color based on flower type
        // 80% blue priority for most flowers
        let variants = coinFlip(0.8) ? blueVariants : otherVariants

        // Dahlias look best in specific colors
        if (flowerType === 'dahlia') {
            variants = ['creamy-white', 'coral-pink', 'soft-pink', 'royal-blue']
        }

        const variant = randomElement(variants)

        // Scale factor: Front (y=0) = 1.0, Back (y=90) = ~0.6
        const yPos = randomRange(0, 90) // 0-90% of the 25vh garden container
        const depthScale = 1 - (yPos / 100) * 0.4

        flowers.push({
            variant,
            // Apply scale to dimensions
            stemHeight: randomRange(80, 170) * depthScale,
            headSize: randomRange(40, 65) * depthScale,
            swayDuration: randomRange(3.5, 5.5),
            swayDelay: randomRange(0, 2),
            bloomDelay: i * 0.12,
            petalCount: flowerType === 'daisy' ? randomInt(5, 7) : 6,
            flowerType,
            x: randomRange(0, 95),
            y: yPos,
        })
    }

    // Sort by Y (depth) - render furthest back (highest Y) first
    return flowers.sort((a, b) => b.y - a.y)
}

const flowerData = generateFlowers()

export function FlowerBed() {
    return (
        <div className="garden">
            {flowerData.map((flower, i) => (
                <Flower
                    key={i}
                    {...flower}
                    style={{
                        left: `${flower.x}%`,
                        bottom: `${flower.y}%`,
                        zIndex: Math.floor(100 - flower.y)
                    }}
                />
            ))}
        </div>
    )
}

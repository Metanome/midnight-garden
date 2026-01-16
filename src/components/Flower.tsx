import React from 'react'
import '../styles/components/Flowers.css'

interface FlowerProps {
    variant: string
    stemHeight: number
    headSize: number
    swayDuration: number
    swayDelay: number
    bloomDelay: number
    petalCount: number
    flowerType?: 'daisy' | 'rose' | 'tulip' | 'pom' | 'dahlia'
    style?: React.CSSProperties
}

export function Flower({
    variant,
    stemHeight,
    headSize,
    swayDuration,
    swayDelay,
    bloomDelay,
    petalCount,
    flowerType = 'daisy',
    style
}: FlowerProps) {

    const renderFlowerHead = () => {
        switch (flowerType) {
            case 'rose':
                return <SimpleFlower size={headSize} petalCount={petalCount + 4} />
            case 'tulip':
                return <TulipHead size={headSize} />
            case 'pom':
                return <PomHead size={headSize} />
            case 'dahlia':
                return <DahliaHead size={headSize} />
            default:
                return <SimpleFlower size={headSize} petalCount={petalCount} />
        }
    }

    return (
        <div
            className={`flower ${variant} ${flowerType}`}
            style={{
                ...style, // Apply positioning styles (left, bottom, zIndex)
                '--sway-duration': `${swayDuration}s`,
                '--sway-delay': `${swayDelay}s`,
                '--bloom-delay': `${bloomDelay}s`,
                '--head-size': `${headSize}px`,
            } as React.CSSProperties}
        >
            {renderFlowerHead()}

            <div
                className="flower-stem"
                style={{ '--stem-height': `${stemHeight}px` } as React.CSSProperties}
            >
                {/* Main leaves */}
                <div className="flower-leaf-container left" style={{ top: '25%' }}>
                    <div className="flower-leaf realistic" />
                </div>
                <div className="flower-leaf-container right" style={{ top: '55%' }}>
                    <div className="flower-leaf realistic" />
                </div>

                {/* Small branches */}
                <div className="stem-branch left" style={{ top: '40%' }} />
                <div className="stem-branch right" style={{ top: '70%' }} />
            </div>
        </div>
    )
}

// Simple 2D Flower - clean, symmetrical petals around center
function SimpleFlower({ size, petalCount }: { size: number, petalCount: number }) {
    const centerRadius = size * 0.12  // Smaller center
    const petalWidth = size * 0.24
    const petalHeight = size * 0.40

    return (
        <div className="simple-flower" style={{ width: size, height: size }}>
            {/* Petals - each positioned at center, then rotated outward */}
            {Array.from({ length: petalCount }).map((_, i) => {
                const rotation = (360 / petalCount) * i
                return (
                    <div
                        key={i}
                        className="simple-petal"
                        style={{
                            position: 'absolute',
                            width: petalWidth,
                            height: petalHeight,
                            left: '50%',
                            top: '50%',
                            marginLeft: -petalWidth / 2,
                            marginTop: -petalHeight,  // Petal extends upward from center
                            transform: `rotate(${rotation}deg)`,
                            transformOrigin: `50% 100%`,  // Rotate around bottom center (the center point)
                            /* borderRadius defined in CSS now */
                        }}
                    />
                )
            })}
            {/* Yellow center - on top */}
            <div className="simple-center" style={{ width: centerRadius * 2, height: centerRadius * 2 }} />
        </div>
    )
}

// Tulip - cup-shaped, no center, no stamens
function TulipHead({ size }: { size: number }) {
    return (
        <div className="flower-head tulip" style={{ '--head-size': `${size}px` } as React.CSSProperties}>
            <div className="tulip-petal back left" style={{ width: size * 0.4, height: size * 0.7 }} />
            <div className="tulip-petal back right" style={{ width: size * 0.4, height: size * 0.7 }} />
            <div className="tulip-petal front left" style={{ width: size * 0.35, height: size * 0.65 }} />
            <div className="tulip-petal front center" style={{ width: size * 0.4, height: size * 0.7 }} />
            <div className="tulip-petal front right" style={{ width: size * 0.35, height: size * 0.65 }} />
        </div>
    )
}

// Pom - Enchanter's Nightshade (Glowing Orb)
function PomHead({ size }: { size: number }) {
    return (
        <div className="flower-head pom" style={{ width: size, height: size }}>
            <div className="pom-orb" />
            <div className="pom-glitter" />
        </div>
    )
}

// Dahlia - Layered paper-cut style
function DahliaHead({ size }: { size: number }) {
    const centerRadius = size * 0.15
    const outerPetalCount = 12
    const innerPetalCount = 8

    return (
        <div className="flower-head dahlia" style={{ width: size, height: size }}>
            {/* Outer Petals */}
            {Array.from({ length: outerPetalCount }).map((_, i) => {
                const rotation = (360 / outerPetalCount) * i
                return (
                    <div
                        key={`outer-${i}`}
                        className="dahlia-petal outer"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                            width: size * 0.2, // Narrower
                            height: size * 0.5,
                            left: '50%',
                            top: '50%',
                            marginLeft: -(size * 0.1),
                            marginTop: -(size * 0.5),
                        }}
                    />
                )
            })}

            {/* Inner Petals - offset rotation */}
            {Array.from({ length: innerPetalCount }).map((_, i) => {
                const rotation = (360 / innerPetalCount) * i + (360 / innerPetalCount / 2)
                return (
                    <div
                        key={`inner-${i}`}
                        className="dahlia-petal inner"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                            width: size * 0.15,
                            height: size * 0.35,
                            left: '50%',
                            top: '50%',
                            marginLeft: -(size * 0.075),
                            marginTop: -(size * 0.35),
                        }}
                    />
                )
            })}

            {/* Distinct Yellow Center */}
            <div className="simple-center" style={{ width: centerRadius * 2, height: centerRadius * 2 }} />
        </div>
    )
}

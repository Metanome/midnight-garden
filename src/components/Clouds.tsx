import { useTheme } from '../contexts/ThemeContext'
import { randomRange } from '../utils/random'
import '../styles/components/Clouds.css'

export function Clouds() {
    const { isDay } = useTheme()

    // Don't render anything at night
    if (!isDay) return null

    return (
        <div className="clouds-container">
            {Array.from({ length: 6 }).map((_, i) => (
                <div
                    key={i}
                    className="cloud"
                    style={{
                        top: `${randomRange(10, 40)}%`,
                        left: `${randomRange(-20, 100)}%`,
                        '--float-duration': `${randomRange(40, 70)}s`,
                        '--float-delay': `${randomRange(-20, 0)}s`,
                        '--scale': randomRange(0.7, 1.3),
                        opacity: randomRange(0.7, 0.9),
                        zIndex: Math.floor(randomRange(1, 5))
                    } as React.CSSProperties}
                >
                    <div className="cloud-puff center" />
                    <div className="cloud-puff left" />
                    <div className="cloud-puff right" />
                    <div className="cloud-puff top" />
                </div>
            ))}
        </div>
    )
}

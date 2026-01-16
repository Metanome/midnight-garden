import { CSSProperties } from 'react'
import '../styles/components/Sky.css'

interface CometProps {
    startX: number
    startY: number
    endY: number
    angle: number
    duration: number
    delay: number
}

export function Comet({ startX, startY, endY, angle, duration, delay }: CometProps) {
    return (
        <div
            className="comet comet-dynamic"
            style={{
                '--start-x': `${startX}%`,
                '--start-y': `${startY}%`,
                '--end-y': `${endY}%`,
                '--angle': `${angle}deg`,
                '--duration': `${duration}s`,
                '--delay': `${delay}s`,
            } as CSSProperties}
        >
            <div className="comet-tail-secondary" />
            <div className="comet-tail-primary" />
            <div className="comet-head" />
        </div>
    )
}

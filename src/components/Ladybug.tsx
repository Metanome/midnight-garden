import { CSSProperties } from 'react'

interface LadybugProps {
    crawlDuration?: number
    crawlDelay?: number
    bottomOffset?: number
    direction?: 'left' | 'right'
}

export function Ladybug({
    crawlDuration = 30,
    crawlDelay = 0,
    bottomOffset = 20,
    direction = 'right'
}: LadybugProps) {
    return (
        <div
            className={`ladybug direction-${direction}`}
            style={{
                '--crawl-duration': `${crawlDuration}s`,
                '--crawl-delay': `${crawlDelay}s`,
                '--bottom-offset': `${bottomOffset}vh`,
            } as CSSProperties}
        >
            <div className="ladybug-body">
                <div className="ladybug-antennae" />
                <div className="ladybug-line" />
            </div>
        </div>
    )
}

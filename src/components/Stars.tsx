import { CSSProperties } from 'react'

import { randomRange } from '../utils/random'

export function Stars() {
    return (
        <>
            {Array.from({ length: 150 }).map((_, i) => {
                const size = randomRange(1, 3)
                return (
                    <div
                        key={i}
                        className="star"
                        style={{
                            left: `${randomRange(0, 100)}%`,
                            top: `${randomRange(0, 60)}%`,
                            width: `${size}px`,
                            height: `${size}px`,
                            '--duration': `${randomRange(2, 5)}s`,
                            '--delay': `${randomRange(0, 5)}s`,
                        } as CSSProperties}
                    />
                )
            })}
        </>
    )
}

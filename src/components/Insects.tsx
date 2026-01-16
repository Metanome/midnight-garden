import { useTheme } from '../contexts/ThemeContext'
import { randomRange } from '../utils/random'
import { Ladybug } from './Ladybug'
import { Dragonfly } from './Dragonfly'
import { Firefly } from './Firefly'
import { Butterfly } from './Butterfly'
import '../styles/components/Insects.css'

// Peaceful insects: Fireflies, Ladybugs, Dragonflies, Butterflies

export function Insects() {
    const { isDay } = useTheme()

    return (
        <>
            {/* Butterflies - fluttering paths */}
            <Butterfly flightDuration={22} flightDelay={0} />
            <Butterfly colorClass="purple" pathClass="path-2" flightDuration={25} flightDelay={5} />
            <Butterfly colorClass="pink" pathClass="path-3" flightDuration={30} flightDelay={10} />

            {/* Fireflies - glowing and floating (Night only) */}
            {!isDay && Array.from({ length: 8 }).map((_, i) => (
                <Firefly
                    key={`firefly-${i}`}
                    startX={10 + i * 10}
                    startY={randomRange(50, 70)}
                    floatDuration={randomRange(8, 14)}
                    floatDelay={i * 1.5}
                />
            ))}

            {/* Ladybugs - crawling linearly */}
            <Ladybug crawlDuration={25} crawlDelay={0} bottomOffset={15} direction="right" />
            <Ladybug crawlDuration={35} crawlDelay={5} bottomOffset={22} direction="left" />
            <Ladybug crawlDuration={30} crawlDelay={12} bottomOffset={8} direction="right" />
            <Ladybug crawlDuration={40} crawlDelay={20} bottomOffset={18} direction="left" />

            {/* Dragonflies - elegant flight */}
            <Dragonfly flightDuration={18} flightDelay={2} />
            <Dragonfly flightDuration={22} flightDelay={10} />
        </>
    )
}

import { Comet } from './Comet'
import { CelestialBody } from './CelestialBody'
import { Stars } from './Stars'
import { Clouds } from './Clouds'
import { useTheme } from '../contexts/ThemeContext'
import '../styles/components/Sky.css'

export function Sky() {
    const { isDay } = useTheme()

    return (
        <>
            <Clouds />
            {!isDay && <Stars />}
            <CelestialBody />

            {!isDay && (
                <>
                    <Comet
                        startX={-10}
                        startY={5}
                        endY={35}
                        angle={25}
                        duration={18}
                        delay={0}
                    />
                    <Comet
                        startX={-10}
                        startY={20}
                        endY={45}
                        angle={15}
                        duration={25}
                        delay={8}
                    />
                    <Comet
                        startX={-10}
                        startY={12}
                        endY={38}
                        angle={20}
                        duration={22}
                        delay={15}
                    />
                </>
            )}
        </>
    )
}

import { useTheme } from '../contexts/ThemeContext'
import '../styles/components/Sky.css'

export function CelestialBody() {
    const { isDay, toggleTheme } = useTheme()

    return (
        <div
            className={`celestial-body ${isDay ? 'sun' : 'moon'}`}
            onClick={toggleTheme}
            role="button"
            aria-label={isDay ? "Switch to Night" : "Switch to Day"}
        />
    )
}

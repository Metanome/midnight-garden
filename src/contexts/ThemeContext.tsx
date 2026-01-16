import { createContext, useContext, useState, ReactNode, useEffect } from 'react'

interface ThemeContextType {
    isDay: boolean
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [isDay, setIsDay] = useState(false)

    const toggleTheme = () => {
        setIsDay(prev => !prev)
    }

    // Update body class for global styles
    useEffect(() => {
        if (isDay) {
            document.body.classList.add('day-mode')
        } else {
            document.body.classList.remove('day-mode')
        }
    }, [isDay])

    return (
        <ThemeContext.Provider value={{ isDay, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }
    return context
}

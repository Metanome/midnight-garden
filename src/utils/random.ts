export function randomRange(min: number, max: number): number {
    return min + Math.random() * (max - min)
}

export function randomInt(min: number, max: number): number {
    return Math.floor(randomRange(min, max + 1))
}

export function randomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)]
}

export function coinFlip(chance: number = 0.5): boolean {
    return Math.random() < chance
}

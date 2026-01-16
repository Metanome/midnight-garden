import { FallingPetals } from './FallingPetals'
import { Insects } from './Insects'
import { Grass } from './Grass'
import { TinyFlowers } from './TinyFlowers'
import { FlowerBed } from './FlowerBed'
import '../styles/components/Garden.css'

export function Garden() {
    return (
        <>
            {/* Falling petals layer */}
            <FallingPetals />

            {/* Ground / Grass */}
            <div className="ground">
                <Grass />
                <TinyFlowers />
            </div>

            {/* Main Garden Container */}
            <FlowerBed />

            {/* Peaceful insects */}
            <Insects />
        </>
    )
}

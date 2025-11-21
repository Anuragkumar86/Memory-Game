import { Tile } from "../utils/gameUtils"

type Props = {
    tile: Tile;
    onClick: () => void;
    disabled: boolean
}

export default function TileComponent({ tile, onClick, disabled }: Props) {
    const flipped = tile.isFlipped || tile.isMatched;

    return (
        <div
            // Base Tile Container
            className={`
                relative aspect-square 
                ${!disabled ? "cursor-pointer" : "cursor-default"} 
                rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300
                // ${tile.isMatched ? "opacity-70 scale-[0.98]" : "opacity-100"}
            `}
            // Only allow click if not disabled
            onClick={() => !disabled && onClick()}
        >
            <div 
                // Flipping Container
                className={`
                    relative w-full h-full 
                    transition-transform duration-700 
                    transform-style-preserve-3d 
                    ${flipped ? "rotate-y-180" : ""}
                `}
            >
                {/* BACK FACE (Unflipped) */}
                <div 
                    className={`
                        absolute inset-0 flex items-center justify-center 
                        bg-gradient-to-br from-indigo-600 to-purple-700 
                        text-white text-3xl font-extrabold select-none
                        rounded-xl backface-hidden 
                        shadow-inner shadow-indigo-900/50
                        ${disabled && !tile.isMatched ? "ring-4 ring-red-400/50" : ""}
                    `}
                >
                    {/* Use a modern icon or pattern instead of plain text */}
                    🧠
                </div>
                
                {/* FRONT FACE (Flipped) */}
                <div 
                    className={`
                        absolute inset-0 flex items-center justify-center 
                        bg-white 
                        overflow-hidden 
                        rotate-y-180 backface-hidden 
                        rounded-xl 
                        ${tile.isMatched ? "border-4 border-green-500 shadow-green-400/50 shadow-lg" : "border-4 border-gray-300"}
                    `}
                >
                    <img 
                        src={tile.value} 
                        className="w-full h-full object-cover p-2" // Added padding for a slight border effect
                        alt="Tile content"
                    />
                </div>

            </div>

        </div>
    )
}
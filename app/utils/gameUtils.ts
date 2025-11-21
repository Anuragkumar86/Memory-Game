export type Tile = {
    id: number;
    value: string;
    isFlipped: boolean;
    isMatched: boolean
}

const ICONS = [
    "/images/motu.jpg",
    // "/images/motu.jpg",
    "/images/patlu.jpg",
    // "/images/patlu.jpg",
    "/images/motu_patlu.jpg",
    // "/images/motu_patlu.jpg",
    "/images/john.jpg",
    // "/images/john.jpg",
    "/images/chingam.jpg",
    // "/images/chingam.jpg",
    "/images/doctor.jpg",
    // "/images/doctor.jpg",
    
]

export function shuffle<T>(arr: T[]): T[]{
    return arr.map((x) => ({x, r:Math.random()}))
    .sort((a,b) => a.r - b.r)
    .map((i) => i.x)
}

export function createShuffledTiles(): Tile[]{
    const pairs = ICONS.flatMap((img, idx) => [
        {id: idx*2, value:img, isFlipped: false, isMatched: false},
        {id: idx*2 + 1, value:img, isFlipped: false, isMatched: false},
        
    ])
    return shuffle(pairs)
}
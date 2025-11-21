"use client"

import { useEffect, useState } from "react";
import { createShuffledTiles, Tile } from "../utils/gameUtils";
import TileComponent from "./Tile";


export default function GameBoard(){
    const [tiles, setTiles] = useState<Tile[]>([]);
    const [firstIndex, setFirstIndex] = useState<number | null>(null)
    const [secondIndex, setSecondIndex] = useState<number | null>(null)
    const [isChecking, setIsChecking] = useState(false)
    const [moves, setMoves] = useState(0);
    const [won, setWon] = useState(false)

    useEffect(() => {
        resetGame()
    },[])

    function resetGame(){
        setTiles(createShuffledTiles());
        setMoves(0);
        setWon(false);
        setFirstIndex(null);
        setSecondIndex(null)
        setIsChecking(false)
    }

    function handleClick(index: number){
        console.log("Inside handle Click")
        if(isChecking) return;

        if(tiles[index].isFlipped || tiles[index].isMatched){
            return;
        }

        const updated = tiles.map((t, i) => 
        i === index ? {...t, isFlipped: true}: t
        )
        setTiles(updated);

        if(firstIndex === null){
            setFirstIndex(index);
            return
        }
        if(secondIndex === null){
            setSecondIndex(index);
            setIsChecking(true);
            setMoves((m) => m+1)

            const first = updated[firstIndex];
            const second = updated[index];

            if(first.value === second.value){
                const matched = updated.map((t, i) => 
                    i === firstIndex || i === index ? {...t, isMatched: true} : t
                )

                setTiles(matched);
                setFirstIndex(null);
                setSecondIndex(null);
                setIsChecking(false);

                if(matched.every((t) => t.isMatched)){
                    setWon(true)
                }
                
            }
            else{
                setTimeout(() =>{
                    const reset = updated.map((t, i) => 
                        i === firstIndex || i === index ? {...t, isFlipped: false}: t
                    )
                    setTiles(reset);
                    setFirstIndex(null);
                    setSecondIndex(null);
                    setIsChecking(false);
                }, 700)
            }
            
        }

    }

    return (
    // 1. Main Container: Increased width, dark background, centered, and added padding.
    <div className="max-w-3xl mx-auto p-6 md:p-8 bg-gray-900 h-screen">
        
        {/* 2. Header and Stats */}
        <div className="flex justify-between items-center mb-8 p-4 bg-gray-800 rounded-xl shadow-2xl">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 tracking-wider">
                🧠 Memory Match
            </h1>
            
            <div className="flex items-center space-x-4 mx-4">
                <p className="text-xl font-bold text-gray-300">
                    Moves: 
                    <span className="text-green-400 ml-2 text-3xl transition-colors duration-300">{moves}</span>
                </p>
            </div>
        </div>

        {/* 3. Win Modal/Banner */}
        {won && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
                <div className="bg-white p-10 rounded-2xl shadow-2xl text-center">
                    <p className="text-2xl md:text-5xl font-extrabold text-green-600 mb-6">
                        🎉 CONGRATULATIONS! 🎉
                    </p>
                    <p className="text-2xl text-gray-700 mb-6">
                        You've matched all the pairs in <span className="font-bold text-blue-500">{moves}</span> moves!
                    </p>
                    <button 
                        className="px-8 py-3 bg-indigo-600 text-white text-xl font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-transform duration-300 transform hover:scale-[1.05]" 
                        onClick={resetGame}
                    >
                        Play Again
                    </button>
                </div>
            </div>
        )}

        {/* 4. Game Grid */}
        <div className="grid grid-cols-4 gap-4 md:gap-6 p-4 bg-gray-800 rounded-2xl shadow-inner">
            {tiles.map((tile, i) => (
                <TileComponent
                    key={tile.id}
                    tile={tile}
                    // Passing isChecking directly to disabled prop ensures clicks are prevented during the check
                    disabled={tile.isMatched || isChecking} 
                    onClick={() => handleClick(i)}
                />
            ))}
        </div>

        {/* 5. Reset Button */}
        <button
            className="mt-8 mx-auto block px-6 py-2 border-2 border-pink-500 text-pink-500 font-semibold rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300"
            onClick={resetGame}
        >
            Start New Game
        </button>
    </div>
)

}
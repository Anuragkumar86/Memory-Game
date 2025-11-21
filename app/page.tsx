import Image from "next/image";
import GameBoard from "./components/GameBoard";

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center font-sans">
      <GameBoard/>

    </div>
  );
}

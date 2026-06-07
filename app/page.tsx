import Image from "next/image";
import Intro from "./components/intro";
import Quiz from "./components/quiz";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        
        <Intro />
        <Quiz />
        
      </main>
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <h1 className="text-sm text-white">
            Made with love by Stiffany Villanueva
          </h1>
        </div>
    </div>
    
  );
}

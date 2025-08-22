 import Image from "next/image";
 import Bg from "@/../public/gggg.jpeg";
 export default function Hero() {
 return (
 <div className="flex w-full">
 <div className="relative w-full h-[700px]">
 <Image src={Bg} alt="background" fill className="object-cover" />
 <div className="absolute inset-0 bg-gradient-to-b from-blue-400/50 to-blue-700/70"></div>
 <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center justify-center">
 <div className="text-2xl mb-2">
 <span className="text-white">
 From IT outsourcing development to IT business consulting
 </span>
 </div>
 <div className="text-white text-9xl font-bold ">TEAMPLATE</div>
 </div>
 </div>
 </div>
 );
 }
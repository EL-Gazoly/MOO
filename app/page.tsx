import Image from "next/image";
import { Button } from "@nextui-org/button";
import Landing from "./landing/page";
import BackGroundDark from '@/assets/background/dark.svg'

export default function Home() {
  return (
   <div className="bg-dark w-screen h-screen text-primary-light"
    style={{
      fontFamily: "K2D, sans-serif",
    }}
   >
    <Landing />

   </div>
  );
}



import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRightCircleIcon } from "lucide-react";
import Image from "next/image";


export default function Footer() {
  return (
    /* Hero Section */
    <section className="container mx-auto px-4 py-32">
      <div className="relative text-center px-10 py-12 mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">
        
        <h1 className=" text-black/80 font-bold mb-0 text-6xl">Hello there...</h1>
        <h1 className=" text-black/80 font-medium text-small mb-6">
          <span className="font-bold">NTSP</span> | The National Tourism Service Portal</h1>
        <h1 className=" text-black/70 mb-8 text-6xl">Start a conversation with Us</h1>
        <p className="text-muted-foreground">Feel free to hit us with a message and we will get back to you!
        </p>
        <div className="flex flex-row justify-center items-center gap-2">
          <Link href={"/contact"}>
            <Button size="lg" className="text-lg mt-4 h-12 px-8 font-semibold">
              Contact Us<ArrowRightCircleIcon /></Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
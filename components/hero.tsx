import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRightCircleIcon } from "lucide-react";


export default function Hero(){
    return(
      /* Hero Section */
<section className="container mx-auto px-4 py-32">
<div className="mx-auto max-w-4xl text-center">
  <h1 className=" text-black font-bold mb-0 text-6xl">NTSP</h1>
  <h1 className=" text-black/80 font-medium text-small mb-6">National Tourism Service Portal</h1>
  <h1 className=" text-black mb-8 text-6xl">Expatriate Application & Vetting Module</h1>
  <p className="text-muted-foreground">Interactive Workflow Software streamlining Expatriate Permit allowance process
  </p>
  <div className="flex flex-row justify-center items-center gap-2">
    <Link href={"/sign-up"}>
    <Button size="lg" className="text-lg mt-4 h-12 px-8 font-semibold">
      Make Application<ArrowRightCircleIcon/>
      </Button>
      </Link>
   </div>
</div>
</section>
 );
}
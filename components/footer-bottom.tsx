"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";

export default function FooterBottom() {
  return (
    /* Hero Images with Tabs */
    <section className="items-center border-t bg-gray-100 py-16" >
      <div>
        <div className="flex-1 items-center mx-auto max-w-6xl">

          {/* Tabs */}
          <div className="relative flex gap-2 justify-center mb-8 ">
            <Image
              src="/favicon.png"
              alt="Organize Applications"
              width={80}
              height={50}
            />
            <div>
              <div className="flex py-4">
                  <Button variant={"ghost"} >
                  Permits' Allocation

                </Button>
                <Button variant={"ghost"} >
                  Manage Applications

                </Button>
                <Button variant={"ghost"} >
                  Manage Applications

                </Button>
                <Button variant={"ghost"} >
                  Manage Applications

                </Button>
                <Button variant={"ghost"} >
                  Manage Applications
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}
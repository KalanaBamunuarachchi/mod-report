import Link from "next/link";
import React from "react";

export const Navbar = () => {
  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center px-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-zinc-950"
        >
          Mod Report
        </Link>
      </div>
    </nav>
  );
};
"use client"
import Image from "next/image"

export default function Navbar() {
  return (
    <nav className="flex flex-col justify-between h-screen w-64 bg-[#0f172a] text-[#e5e7eb] px-6 py-8">

      {/* Top Section */}
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/logo.png"
          alt="logo"
          width={60}
          height={60}
          priority
        />
        <h1 className="text-lg font-semibold tracking-wide">
          Bookstore
        </h1>
      </div>

      {/* Menu */}
      <ul className="flex flex-col gap-4 mt-10">
        {["Home", "Search", "Vibes", "Community"].map((item) => (
          <li
            key={item}
            className="px-4 py-2 rounded-lg cursor-pointer transition hover:bg-[#1e293b] hover:text-white"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Bottom Section */}
      <div className="text-sm text-gray-400">
        © 2026
      </div>

    </nav>
  )
}
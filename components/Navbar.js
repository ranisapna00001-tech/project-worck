import { motion } from 'framer-motion'

export default function Navbar(){
  return (
    <nav className="w-full flex items-center justify-between px-10 py-6">
      <div className="text-sm font-medium text-gray-800">redacted</div>
      <ul className="flex gap-6 text-sm text-gray-600 opacity-80">
        <li>Features</li>
        <li>Pricing</li>
        <li>Docs</li>
        <li>Changelog</li>
        <li>Status</li>
      </ul>
      <motion.button whileHover={{ y: -3 }} className="bg-white text-black px-4 py-2 rounded-full shadow-sm text-sm">Get started</motion.button>
    </nav>
  )
}

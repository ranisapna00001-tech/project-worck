import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="w-full flex flex-col items-center text-center">
      <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="font-serif text-5xl md:text-6xl leading-tight text-black max-w-4xl">The tool to understand your users before they churn.</motion.h1>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="mt-6 text-gray-500 max-w-2xl">Redacted monitors every interaction, surfaces what matters, and tells you exactly where your product is losing users — before it shows up in your revenue.</motion.p>
      <div className="mt-8 flex gap-4">
        <motion.button whileHover={{ scale:1.02 }} className="bg-black text-white px-5 py-3 rounded-full shadow-sm">Start for free</motion.button>
        <motion.button whileHover={{ scale:1.02 }} className="bg-white/70 border border-gray-200 px-5 py-3 rounded-full">Talk to us</motion.button>
      </div>
    </section>
  )
}

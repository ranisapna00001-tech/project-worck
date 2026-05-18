import { motion } from 'framer-motion'

export default function Dashboard(){
  return (
    <motion.div initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.8}} className="relative bg-white rounded-2xl shadow-soft border p-6 w-full max-w-4xl" style={{borderRadius:20}}>
      <div className="flex">
        <aside className="w-20 pr-4 border-r border-gray-100">
          <div className="h-8 w-8 bg-gray-100 rounded mb-3"></div>
          <div className="h-8 w-8 bg-gray-100 rounded mb-3"></div>
          <div className="h-8 w-8 bg-gray-100 rounded mb-3"></div>
        </aside>
        <div className="flex-1 pl-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Dashboard</div>
              <div className="text-lg font-medium">Hello, Erik 👋</div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="bg-gray-50 px-3 py-2 rounded text-sm">Search</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-black text-white p-4 rounded-lg">
              <div className="text-xs text-gray-200">Brand mentions</div>
              <div className="text-2xl font-semibold mt-2">3,426,178</div>
            </div>
            <div className="bg-black text-white p-4 rounded-lg">
              <div className="text-xs text-gray-200">Clicks</div>
              <div className="text-2xl font-semibold mt-2">1,054,320</div>
            </div>
            <div className="bg-black text-white p-4 rounded-lg">
              <div className="text-xs text-gray-200">Revenue</div>
              <div className="text-2xl font-semibold mt-2">$5,435.50</div>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 p-3 rounded">
            <div className="h-28 bg-white rounded"></div>
          </div>

          <div className="mt-6">
            <div className="text-sm text-gray-500">Recent Orders</div>
            <div className="mt-3 bg-white border rounded p-3">
              <div className="flex justify-between text-sm text-gray-700">
                <div>Erik Pedersen</div>
                <div>$2900</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

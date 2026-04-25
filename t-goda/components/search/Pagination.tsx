'use client'

import { useState } from 'react'

export default function Pagination() {
  const [current, setCurrent] = useState(1)
  const pages = [1, 2, 3, '...', 12]

  return (
    <div className="flex justify-center items-center gap-1.5 py-6">
      <button className="w-[34px] h-[34px] rounded-md border border-gray-200 bg-white flex items-center justify-center text-sm hover:bg-gray-50 transition-colors">
        ‹
      </button>
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={i} className="w-[34px] h-[34px] flex items-center justify-center text-sm text-gray-500">
            ...
          </span>
        ) : (
          <button
            key={i}
            onClick={() => setCurrent(Number(p))}
            className={`w-[34px] h-[34px] rounded-md border text-sm transition-colors ${
              current === p
                ? 'bg-primary text-white border-primary'
                : 'bg-white border-gray-200 hover:bg-gray-50'
            }`}
          >
            {p}
          </button>
        )
      )}
      <button className="w-[34px] h-[34px] rounded-md border border-gray-200 bg-white flex items-center justify-center text-sm hover:bg-gray-50 transition-colors">
        ›
      </button>
    </div>
  )
}

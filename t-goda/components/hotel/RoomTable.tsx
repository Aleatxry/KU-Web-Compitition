import type { Room } from '@/types'

interface RoomTableProps {
  rooms: Room[]
}

export default function RoomTable({ rooms }: RoomTableProps) {
  return (
    <section className="mb-9">
      <h2 className="text-lg font-bold mb-4">Select Your Room</h2>
      <div className="w-full border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Room Type</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Sleeps</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Today&apos;s Price</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Options</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room, idx) => (
              <tr
                key={room.id}
                className={`align-middle ${idx < rooms.length - 1 ? 'border-b border-gray-200' : ''}`}
              >
                {/* Room name */}
                <td className="px-4 py-4">
                  {room.limited && (
                    <span className="inline-block bg-red-100 text-crimson text-[10px] font-semibold px-2 py-0.5 rounded mb-1.5">
                      LIMITED TIME OFFER
                    </span>
                  )}
                  <p className="text-sm font-semibold">{room.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{room.size} • {room.details}</p>
                  <button className="text-primary text-xs flex items-center gap-0.5 mt-1 hover:underline">
                    Room details
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </td>

                {/* Sleeps */}
                <td className="px-4 py-4">
                  <div className="flex gap-1 text-gray-400 text-base">
                    {Array.from({ length: room.sleeps }).map((_, i) => (
                      <span key={i}>👤</span>
                    ))}
                  </div>
                </td>

                {/* Price */}
                <td className="px-4 py-4">
                  <p className="text-xs text-gray-400 line-through">${room.originalPrice.toLocaleString()}</p>
                  <p className="text-lg font-bold">${room.pricePerNight.toLocaleString()}</p>
                  <p className="text-[11px] text-gray-500">Includes taxes & fees</p>
                </td>

                {/* Perks */}
                <td className="px-4 py-4">
                  {room.perks.map((perk) => (
                    <p key={perk} className="text-xs text-green-600 flex items-center gap-1 mb-0.5">
                      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {perk}
                    </p>
                  ))}
                  {room.urgentText && (
                    <p className="text-xs text-crimson font-medium mt-1">{room.urgentText}</p>
                  )}
                </td>

                {/* CTA */}
                <td className="px-4 py-4 text-right">
                  <button
                    className={`px-4 py-2 rounded-md text-[13px] font-semibold transition-colors ${
                      room.limited
                        ? 'bg-crimson hover:bg-crimson-dark text-white'
                        : 'bg-white text-primary border-[1.5px] border-primary hover:bg-primary-light'
                    }`}
                  >
                    Select
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

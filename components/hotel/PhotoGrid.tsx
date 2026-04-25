import Image from 'next/image'

interface PhotoGridProps {
  images: string[]
  hotelName: string
}

export default function PhotoGrid({ images, hotelName }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-[1fr_240px] gap-2 h-[340px] rounded-xl overflow-hidden mb-8">
      {/* Main image */}
      <div className="relative">
        <Image src={images[0]} alt={hotelName} fill className="object-cover" sizes="800px" />
      </div>

      {/* Side grid */}
      <div className="grid grid-rows-2 gap-2 h-[340px]">
        <div className="grid grid-cols-2 gap-2">
          {images.slice(1, 3).map((src, i) => (
            <div key={i} className="relative">
              <Image src={src} alt={`${hotelName} ${i + 2}`} fill className="object-cover" sizes="120px" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative">
            <Image src={images[3]} alt={`${hotelName} 4`} fill className="object-cover" sizes="120px" />
          </div>
          <div className="relative cursor-pointer group">
            <Image src={images[4]} alt={`${hotelName} 5`} fill className="object-cover" sizes="120px" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-semibold group-hover:bg-black/60 transition-colors">
              +124 photos
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

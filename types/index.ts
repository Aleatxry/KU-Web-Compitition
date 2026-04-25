export interface Hotel {
  id: string
  name: string
  location: string
  sublocation: string
  stars: number
  rating: number
  ratingLabel: string
  reviewCount: number
  pricePerNight: number
  originalPrice?: number
  imageUrl: string
  amenities: string[]
  badge?: string
  urgent?: string
  discount?: number
}

export interface Room {
  id: string
  name: string
  size: string
  details: string
  sleeps: number
  pricePerNight: number
  originalPrice: number
  perks: string[]
  urgentText?: string
  limited?: boolean
}

export interface Review {
  id: string
  author: string
  country: string
  initials: string
  avatarColor: string
  rating: number
  date: string
  text: string
}

export interface HotelDetail {
  id: string
  name: string
  stars: number
  badge: string
  address: string
  rating: number
  ratingLabel: string
  reviewCount: number
  ratings: {
    cleanliness: number
    service: number
    location: number
  }
  description: string
  amenities: string[]
  images: string[]
  rooms: Room[]
  reviews: Review[]
  mapLat: number
  mapLng: number
}

export interface SearchParams {
  destination: string
  checkIn: string
  checkOut: string
  adults: number
  rooms: number
}

export interface Destination {
  id: string
  city: string
  country: string
  imageUrl: string
  startingFrom: number
  badge?: string
}

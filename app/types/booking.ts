export interface Airport {
  code: string
  city: string
  name: string
  region: string
}

export interface Flight {
  id: string
  departure: string
  arrival: string
  dayOffset?: number
  duration: string
  aircraft: string
  economy: number
  business: number
  seats: number
}

export interface FlightSelection {
  flight: Flight
  cabin: 'economy' | 'business'
  price: number
}

export interface Passenger {
  lastName: string
  firstName: string
  birthDate: string
  gender: string
  nationality: string
}

export interface DemoReservation {
  id: string
  createdAt: string
  origin: string
  destination: string
  departDate: string
  returnDate: string
  adults: number
  outbound: FlightSelection
  inbound: FlightSelection | null
  total: number
  status: 'confirmed' | 'cancelled'
}

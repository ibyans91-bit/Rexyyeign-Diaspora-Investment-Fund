export type UserRole =
  | "diaspora-investor"
  | "youth-entrepreneur"
  | "vetting-council-member"
  | "tenant"
  | "landlord"
  | "buyer"
  | "seller"
  | "admin"
  | "agent"
  | "job-seeker"
  | "affiliate-marketer"
  | "car-dealer"

export interface User {
  id: string
  email: string
  full_name: string // Changed from 'name' to match Supabase convention
  roles: UserRole[] // Now supports multiple roles
  avatar_url?: string
  phone?: string
  is_active: boolean
  created_at?: string
}

export interface RealEstateListing {
  id: string
  title: string
  priceUSD: number
  priceSLL: number
  location: string
  district: string
  size: number
  bedrooms: number
  bathrooms: number
  type: "sale" | "rent" | "lease"
  furnished: "furnished" | "semi-furnished" | "unfurnished"
  images: string[]
  videos?: string[] // Added video support
  description: string
  features: string[]
  sellerId: string
  sellerName: string
  sellerEmail: string
  sellerPhone: string
  status: "pending" | "approved" | "rejected" // Added approval status
  is_featured: boolean // Added featured flag for premium listings
  created_at: string
  // Investment properties for diaspora investors
  investmentEnabled?: boolean
  investmentGoal?: number
  investmentRaised?: number
  expectedReturn?: number // Annual ROI percentage
  minInvestment?: number
  investmentTerm?: number // Investment period in months
}

export interface CarListing {
  id: string
  make: string
  model: string
  year: number
  mileage: number
  priceUSD: number
  priceSLL: number
  location: string
  images: string[]
  videos?: string[] // Added video support
  description: string
  sellerId: string
  sellerName: string
  sellerEmail: string
  sellerPhone: string
  status: "pending" | "approved" | "rejected" // Added approval status
  is_featured: boolean // Added featured flag
  created_at: string
}

export interface LuxuryGood {
  id: string
  title: string
  category: "furniture" | "appliances" | "electronics" | "decor"
  condition: "new" | "like-new" | "used"
  priceUSD: number
  priceSLL: number
  location: string
  images: string[]
  videos?: string[] // Added video support
  description: string
  sellerId: string
  sellerName: string
  sellerEmail: string
  sellerPhone: string
  status: "pending" | "approved" | "rejected" // Added approval status
  is_featured: boolean // Added featured flag
  created_at: string
}

export interface JobListing {
  id: string
  title: string
  company: string
  location: string
  type: "full-time" | "part-time" | "contract" | "internship"
  salary: string
  description: string
  requirements: string[]
  contactEmail: string
  posterId: string
  status: "pending" | "approved" | "rejected" // Added approval status
  postedDate: string
}

export interface JobApplication {
  id: string
  jobId: string
  applicantId: string
  applicantName: string
  coverLetter: string
  resumeUrl?: string
  status: "pending" | "reviewed" | "accepted" | "rejected"
  created_at: string
}

export interface Message {
  id: string
  fromId: string
  toId: string
  listingId?: string
  listingType?: "real-estate" | "car" | "luxury-good" | "job"
  subject: string
  content: string
  timestamp: Date
  read: boolean
}

export interface Payment {
  id: string
  userId: string
  listingId?: string
  amountUSD: number
  paymentType: "featured_listing" | "premium_visibility" | "subscription"
  status: "pending" | "completed" | "failed"
  created_at: string
}

export interface AffiliateReferral {
  id: string
  referrerId: string
  referredUserId: string
  commissionEarned: number
  status: "pending" | "paid"
  created_at: string
}

export interface EntrepreneurProfile {
  id: string
  userId: string
  businessName: string
  entrepreneurName: string
  location: string
  district: string
  businessStory: string
  fundingGoal: number
  fundingRaised: number
  images: string[]
  videos?: string[]
  businessType: "retail" | "manufacturing" | "services" | "agriculture" | "tech"
  status: "pending" | "approved" | "rejected"
  created_at: string
}

export interface EntrepreneurUpdate {
  id: string
  entrepreneurId: string
  title: string
  content: string
  images?: string[]
  created_at: string
}

export interface Contribution {
  id: string
  entrepreneurId: string
  supporterId: string
  amountUSD: number
  message?: string
  status: "pending" | "completed" | "failed"
  created_at: string
}

// Sierra Leone districts and major cities
export const sierraLeoneLocations = {
  Western: ["Freetown", "Aberdeen", "Lumley", "Goderich", "Hill Station", "Wilkinson Road", "Kissy", "Regent"],
  Southern: ["Bo", "Kenema", "Moyamba", "Pujehun", "Bonthe"],
  Northern: ["Makeni", "Lungi", "Port Loko", "Kambia", "Kabala"],
  Eastern: ["Kailahun", "Kono", "Koidu"],
}

// Mock users with Sierra Leone context
export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@rexyyeign.sl",
    full_name: "Admin User",
    roles: ["admin"],
    phone: "+232 76 123 456",
    is_active: true,
    created_at: "2025-01-01T00:00:00Z",
  },
  {
    id: "2",
    email: "agent@rexyyeign.sl",
    full_name: "Mohamed Kamara",
    roles: ["agent", "seller"],
    phone: "+232 79 258 258",
    is_active: true,
    created_at: "2025-01-05T00:00:00Z",
  },
  {
    id: "3",
    email: "buyer@example.sl",
    full_name: "Fatmata Sesay",
    roles: ["buyer", "tenant"],
    phone: "+232 77 456 789",
    is_active: true,
    created_at: "2025-01-10T00:00:00Z",
  },
  {
    id: "4",
    email: "landlord@example.sl",
    full_name: "Abdul Rahman",
    roles: ["landlord", "seller"],
    phone: "+232 76 303 100",
    is_active: true,
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: "5",
    email: "jobseeker@example.sl",
    full_name: "Aminata Koroma",
    roles: ["job-seeker"],
    phone: "+232 78 654 321",
    is_active: true,
    created_at: "2025-01-20T00:00:00Z",
  },
  {
    id: "6",
    email: "affiliate@example.sl",
    full_name: "Ibrahim Bangura",
    roles: ["affiliate-marketer", "buyer"],
    phone: "+232 77 111 222",
    is_active: true,
    created_at: "2025-01-25T00:00:00Z",
  },
  {
    id: "7",
    email: "investor@rexyyeign.sl",
    full_name: "Samuel Johnson",
    roles: ["diaspora-investor"],
    phone: "+1 555 123 4567",
    is_active: true,
    created_at: "2025-02-01T00:00:00Z",
  },
  {
    id: "8",
    email: "entrepreneur@rexyyeign.sl",
    full_name: "Mariama Conteh",
    roles: ["youth-entrepreneur"],
    phone: "+232 77 987 654",
    is_active: true,
    created_at: "2025-02-05T00:00:00Z",
  },
  {
    id: "9",
    email: "council@rexyyeign.sl",
    full_name: "Dr. Joseph Koroma",
    roles: ["vetting-council-member"],
    phone: "+232 76 555 777",
    is_active: true,
    created_at: "2025-02-10T00:00:00Z",
  },
]

// Mock real estate listings - Sierra Leone context
export const mockRealEstate: RealEstateListing[] = [
  {
    id: "re-1",
    title: "Luxurious 5 Bedroom House For Rent at Lumley Road",
    priceUSD: 1300,
    priceSLL: 27300000,
    location: "Lumley Road, Freetown",
    district: "Western Urban", // Changed from "Western Area" to "Western Urban"
    size: 3200,
    bedrooms: 5,
    bathrooms: 3,
    type: "rent",
    furnished: "furnished",
    images: ["/modern-apartment.png"],
    videos: [],
    description:
      "Beautiful furnished 5 bedroom apartment for rent at Lumley Road. Features modern amenities, backup generator, water supply, and excellent security.",
    features: [
      "EDSA Power (Main Grid)",
      "Generator",
      "Borehole",
      "Water Supply from Guma",
      "Fully Fenced",
      "DSTV Ready",
      "Modern Kitchen",
    ],
    sellerId: "4",
    sellerName: "Abdul Rahman",
    sellerEmail: "landlord@example.sl",
    sellerPhone: "+232 76 303 100",
    status: "approved",
    is_featured: true,
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: "re-2",
    title: "3 Bedroom House For Sale at Regent",
    priceUSD: 200000,
    priceSLL: 4200000000,
    location: "Regent, Freetown",
    district: "Western Rural", // Changed from "Western Area" to "Western Rural"
    size: 2500,
    bedrooms: 3,
    bathrooms: 2,
    type: "sale",
    furnished: "unfurnished",
    images: ["/modern-family-house.png"],
    videos: [],
    description:
      "Spacious 3-bedroom house for sale in the serene area of Regent. Perfect for families, with beautiful mountain views and cool weather.",
    features: ["Solar Power Ready", "Large Compound", "Fully Fenced", "Parking Space", "Water Tank", "Staff Quarters"],
    sellerId: "4",
    sellerName: "Abdul Rahman",
    sellerEmail: "landlord@example.sl",
    sellerPhone: "+232 76 303 100",
    status: "approved",
    is_featured: false,
    created_at: "2025-01-20T00:00:00Z",
  },
  {
    id: "re-3",
    title: "2 Bedroom Beachfront Home at Aberdeen",
    priceUSD: 1100,
    priceSLL: 23100000,
    location: "Aberdeen, Freetown",
    district: "Western Urban", // Changed from "Western Area" to "Western Urban"
    size: 1500,
    bedrooms: 2,
    bathrooms: 1,
    type: "rent",
    furnished: "semi-furnished",
    images: ["/luxury-penthouse-interior.png"],
    videos: [],
    description:
      "2-bedroom beachfront home in serene residential area of Aberdeen. Walking distance to the beach, restaurants, and shopping centers.",
    features: ["Beach Access", "Generator", "Water Supply", "Secure Compound", "Parking", "Borehole"],
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-01-25T00:00:00Z",
  },
  {
    id: "re-4",
    title: "Office Space For Rent at Wilkinson Road",
    priceUSD: 60000,
    priceSLL: 1260000000,
    location: "Wilkinson Road, Freetown",
    district: "Western Urban", // Changed from "Western Area" to "Western Urban"
    size: 4000,
    bedrooms: 0,
    bathrooms: 4,
    type: "rent",
    furnished: "unfurnished",
    images: ["/modern-apartment.png"],
    videos: [],
    description:
      "Well structured and functional office space to rent at Scan Drive, off Wilkinson Road. Ideal for corporate offices, NGOs, and businesses.",
    features: [
      "EDSA Power",
      "Generator",
      "Ample Parking",
      "Security",
      "Water Supply",
      "Conference Rooms",
      "Central Location",
    ],
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-01-30T00:00:00Z",
  },
  {
    id: "N-RE-001",
    title: "3-Bed House - Makeni Suburb",
    priceUSD: 20000,
    priceSLL: 4200000,
    location: "Makeni, Bombali District, Northern Province",
    district: "Bombali",
    size: 0.6,
    bedrooms: 3,
    bathrooms: 2,
    type: "sale",
    furnished: "unfurnished",
    images: ["/brick-house-makeni-sierra-leone.jpg"],
    videos: [],
    description: "Solid brick house with tiled floors, near schools and local clinics.",
    features: ["Tiled Floors", "Near Schools", "Local Clinic Access", "Solid Brick Construction"],
    sellerId: "2",
    sellerName: "Makeni Homes",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 088 000",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-20T00:00:00Z",
  },
  {
    id: "N-RE-002",
    title: "Large Farming Plot - Koinadugu",
    priceUSD: 4667,
    priceSLL: 980000,
    location: "Kabala area, Koinadugu District, Northern Province",
    district: "Koinadugu",
    size: 5,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/farmland-highland-sierra-leone.jpg"],
    videos: [],
    description: "Fertile upland farm plots suitable for rice, cassava and cash crops.",
    features: ["5 Acres", "Fertile Land", "Highland Climate", "Suitable for Cash Crops"],
    sellerId: "2",
    sellerName: "Highland Estates",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 770 011",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-14T00:00:00Z",
  },
  {
    id: "N-RE-003",
    title: "Town Apartment - Magburaka Road",
    priceUSD: 105,
    priceSLL: 22000,
    location: "Magburaka, Tonkolili District, Northern Province",
    district: "Tonkolili",
    size: 70,
    bedrooms: 2,
    bathrooms: 1,
    type: "rent",
    furnished: "unfurnished",
    images: ["/town-apartment-magburaka-sierra-leone.jpg"],
    videos: [],
    description: "Simple two-bedroom apartment on a quiet street with shop access.",
    features: ["Quiet Location", "Shop Access", "70 sqm", "Town Center"],
    sellerId: "2",
    sellerName: "Tonkolili Rentals",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 455 677",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-10T00:00:00Z",
  },
  {
    id: "N-RE-004",
    title: "Small Shop & Residence - Port Loko Road",
    priceUSD: 4048,
    priceSLL: 850000,
    location: "Port Loko environs, Northern Province (Port Loko District)",
    district: "Port Loko",
    size: 0.3,
    bedrooms: 2,
    bathrooms: 1,
    type: "sale",
    furnished: "unfurnished",
    images: ["/shop-residence-port-loko-sierra-leone.jpg"],
    videos: [],
    description: "Shop with attached living quarters near the busy highway; good rental yield.",
    features: ["Commercial Space", "Living Quarters", "Highway Location", "Good Rental Yield"],
    sellerId: "2",
    sellerName: "NorthWest Realty",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 044 555",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-24T00:00:00Z",
  },
  {
    id: "N-RE-005",
    title: "Hilly Farm Plot - Falaba District",
    priceUSD: 2048,
    priceSLL: 430000,
    location: "Falaba District, Northern Province",
    district: "Falaba",
    size: 2,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/hilly-farmland-falaba-sierra-leone.jpg"],
    videos: [],
    description: "Hilly terrain suitable for small-scale farming or future development.",
    features: ["2 Acres", "Hilly Terrain", "Development Potential", "Small-Scale Farming"],
    sellerId: "2",
    sellerName: "Green North Estates",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 77 123 990",
    status: "approved",
    is_featured: false,
    created_at: "2025-08-30T00:00:00Z",
  },
  {
    id: "S-RE-001",
    title: "3-Bed Family House - Bo City",
    priceUSD: 40476,
    priceSLL: 8500000,
    location: "Bo, Bo District, Southern Province",
    district: "Bo",
    size: 0.5,
    bedrooms: 3,
    bathrooms: 2,
    type: "sale",
    furnished: "unfurnished",
    images: ["/bo-house-01.jpg"],
    videos: [],
    description: "Well-built 3-bedroom family house close to Bo Teaching Hospital and markets. Enclosed compound.",
    features: ["Enclosed Compound", "Near Hospital", "Market Access", "Town Lot"],
    sellerId: "2",
    sellerName: "Abdul Sesay Realty",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 010 011",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-05T00:00:00Z",
  },
  {
    id: "S-RE-002",
    title: "Coastal Plot - Sherbro Island (Bonthe)",
    priceUSD: 10476,
    priceSLL: 2200000,
    location: "Bonthe Town, Bonthe District, Southern Province",
    district: "Bonthe",
    size: 1.0,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/bonthe-land-01.jpg"],
    videos: [],
    description: "Oceanfront plot with easy beach access — ideal for a holiday lodge or private villa.",
    features: ["1 Acre", "Oceanfront", "Beach Access", "Tourism Potential"],
    sellerId: "2",
    sellerName: "SierraView Estates",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 221 000",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-28T00:00:00Z",
  },
  {
    id: "S-RE-003",
    title: "2-Bed Cottage - Moyamba Road",
    priceUSD: 119,
    priceSLL: 25000,
    location: "Moyamba Town, Moyamba District, Southern Province",
    district: "Moyamba",
    size: 80,
    bedrooms: 2,
    bathrooms: 1,
    type: "rent",
    furnished: "unfurnished",
    images: ["/moyamba-cottage-01.jpg"],
    videos: [],
    description: "Cozy cottage close to the main road and local market; water and electricity available.",
    features: ["80 sqm", "Water Available", "Electricity", "Market Access"],
    sellerId: "2",
    sellerName: "Moyamba Property Co.",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 333 055",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-12T00:00:00Z",
  },
  {
    id: "S-RE-004",
    title: "Commercial Shop Unit - Bo Central",
    priceUSD: 286,
    priceSLL: 60000,
    location: "Bo Central, Bo District, Southern Province",
    district: "Bo",
    size: 50,
    bedrooms: 0,
    bathrooms: 1,
    type: "rent",
    furnished: "unfurnished",
    images: ["/bo-shop-01.jpg"],
    videos: [],
    description: "High-footfall shop space suitable for retail or office; busy market street.",
    features: ["50 sqm", "High Footfall", "Market Street", "Commercial"],
    sellerId: "2",
    sellerName: "Bo Market Rentals",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 020 022",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-22T00:00:00Z",
  },
  {
    id: "S-RE-005",
    title: "Seaside Villa Plot - Pujehun Road",
    priceUSD: 20000,
    priceSLL: 4200000,
    location: "Pujehun District, Southern Province (near Mano River estuary)",
    district: "Pujehun",
    size: 2,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/pujehun-land-01.jpg"],
    videos: [],
    description: "Large coastal plot with mature palm trees and access road — perfect for tourism development.",
    features: ["2 Acres", "Coastal", "Palm Trees", "Tourism Development"],
    sellerId: "2",
    sellerName: "Foday & Co. Properties",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 444 033",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-18T00:00:00Z",
  },
  {
    id: "S-RE-006",
    title: "Modern 4-Bed House - Baomahun Street, Bo",
    priceUSD: 69048,
    priceSLL: 14500000,
    location: "Bo, Bo District, Southern Province",
    district: "Bo",
    size: 1,
    bedrooms: 4,
    bathrooms: 3,
    type: "sale",
    furnished: "unfurnished",
    images: ["/bo-house-02.jpg"],
    videos: [],
    description: "Spacious modern house with fenced yard, borehole, and gated parking. Great for families.",
    features: ["1 Town Lot", "Borehole", "Gated Parking", "Fenced Yard"],
    sellerId: "2",
    sellerName: "Alpha Property Services",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 033 344",
    status: "approved",
    is_featured: false,
    created_at: "2025-11-02T00:00:00Z",
  },
  {
    id: "S-RE-007",
    title: "Riverside Plot - Bonthe District",
    priceUSD: 4667,
    priceSLL: 980000,
    location: "Small Town, Bonthe District, Southern Province",
    district: "Bonthe",
    size: 0.75,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/bonthe-land-02.jpg"],
    videos: [],
    description: "Affordable riverside plot near ferry access. Title documentation ready.",
    features: ["0.75 Acre", "Riverside", "Ferry Access", "Title Ready"],
    sellerId: "2",
    sellerName: "Island Lands SL",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 555 000",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-03T00:00:00Z",
  },
  {
    id: "S-RE-008",
    title: "2-Bed Apartment - Moyamba New Estate",
    priceUSD: 143,
    priceSLL: 30000,
    location: "Moyamba New Estate, Moyamba District, Southern Province",
    district: "Moyamba",
    size: 95,
    bedrooms: 2,
    bathrooms: 2,
    type: "rent",
    furnished: "unfurnished",
    images: ["/moyamba-apt-01.jpg"],
    videos: [],
    description: "Bright two-bedroom apartment with secure compound and local transport links.",
    features: ["95 sqm", "Secure Compound", "Transport Links", "Modern"],
    sellerId: "2",
    sellerName: "Community Lettings",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 377 888",
    status: "approved",
    is_featured: false,
    created_at: "2025-11-04T00:00:00Z",
  },
  {
    id: "S-RE-009",
    title: "Small Guesthouse - Bonthe Waterfront",
    priceUSD: 15238,
    priceSLL: 3200000,
    location: "Bonthe Waterfront, Bonthe District, Southern Province",
    district: "Bonthe",
    size: 0.6,
    bedrooms: 6,
    bathrooms: 6,
    type: "sale",
    furnished: "furnished",
    images: ["/bonthe-guesthouse-01.jpg"],
    videos: [],
    description: "Established guesthouse business with 6 ensuite rooms and sea access. Turnkey operation.",
    features: ["6 Rooms", "Ensuite Bathrooms", "Sea Access", "Business Opportunity"],
    sellerId: "2",
    sellerName: "Coastal Ventures",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 244 555",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-12T00:00:00Z",
  },
  {
    id: "S-RE-010",
    title: "Starter Plot - Moyamba Outskirts",
    priceUSD: 571,
    priceSLL: 120000,
    location: "Rural area near Moyamba Town, Moyamba District",
    district: "Moyamba",
    size: 0.25,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/moyamba-land-01.jpg"],
    videos: [],
    description: "Affordable starter plot good for smallholder or first-time homebuilders.",
    features: ["0.25 Acre", "Affordable", "Starter Plot", "Rural"],
    sellerId: "2",
    sellerName: "Greenfields Estate",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 399 001",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-28T00:00:00Z",
  },
  {
    id: "S-RE-011",
    title: "Fenced Family Home - Pujehun Township",
    priceUSD: 214,
    priceSLL: 45000,
    location: "Pujehun Town, Pujehun District, Southern Province",
    district: "Pujehun",
    size: 1,
    bedrooms: 3,
    bathrooms: 2,
    type: "rent",
    furnished: "unfurnished",
    images: ["/pujehun-house-01.jpg"],
    videos: [],
    description: "Secure fenced home close to schools and local markets; ideal for government workers.",
    features: ["1 Town Lot", "Fenced", "Near Schools", "Market Access"],
    sellerId: "2",
    sellerName: "Southern Lettings",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 411 223",
    status: "approved",
    is_featured: false,
    created_at: "2025-10-08T00:00:00Z",
  },
  {
    id: "S-RE-012",
    title: "Beachfront Land - Sherbro Bay (Investment)",
    priceUSD: 32857,
    priceSLL: 6900000,
    location: "Sherbro Bay area, Bonthe District, Southern Province",
    district: "Bonthe",
    size: 3,
    bedrooms: 0,
    bathrooms: 0,
    type: "sale",
    furnished: "unfurnished",
    images: ["/sherbro-land-01.jpg"],
    videos: [],
    description: "Large beachfront tract with tourism potential. Access by boat and road.",
    features: ["3 Acres", "Beachfront", "Tourism Potential", "Boat & Road Access"],
    sellerId: "2",
    sellerName: "Island Investments SL",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 76 299 977",
    status: "approved",
    is_featured: false,
    created_at: "2025-09-30T00:00:00Z",
  },
]

// Mock car listings - Sierra Leone context
export const mockCars: CarListing[] = [
  {
    id: "car-1",
    make: "Toyota",
    model: "Land Cruiser",
    year: 2021,
    mileage: 35000,
    priceUSD: 65000,
    priceSLL: 1365000000,
    location: "Freetown",
    images: ["/2021-toyota-land-cruiser.jpg"],
    videos: [],
    description:
      "Toyota Land Cruiser in excellent condition. Perfect for Sierra Leone roads. Fully serviced, clean papers, duty paid.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-01T00:00:00Z",
  },
  {
    id: "car-2",
    make: "Honda",
    model: "Accord",
    year: 2019,
    mileage: 48000,
    priceUSD: 22000,
    priceSLL: 462000000,
    location: "Bo",
    images: ["/2019-honda-accord.jpg"],
    videos: [],
    description: "Honda Accord, clean and well-maintained. AC working perfectly, new tires, duty paid, ready for use.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-05T00:00:00Z",
  },
  {
    id: "car-3",
    make: "Mercedes-Benz",
    model: "E-Class",
    year: 2022,
    mileage: 15000,
    priceUSD: 58000,
    priceSLL: 1218000000,
    location: "Freetown",
    images: ["/2022-mercedes-e-class.jpg"],
    videos: [],
    description:
      "Luxury Mercedes-Benz E-Class in pristine condition. First owner, full service history, all features working.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-10T00:00:00Z",
  },
]

// Mock luxury goods - Sierra Leone context
export const mockLuxuryGoods: LuxuryGood[] = [
  {
    id: "lg-1",
    title: "Lloyd 280L Double Door Refrigerator",
    category: "appliances",
    condition: "new",
    priceUSD: 850,
    priceSLL: 17850000,
    location: "Freetown",
    images: ["/italian-leather-sofa.jpg"],
    videos: [],
    description:
      "Brand new Lloyd 280 liter double door inverter refrigerator. Energy efficient, made in India. 1 year warranty included.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-15T00:00:00Z",
  },
  {
    id: "lg-2",
    title: "Havells 9000 BTU Split Air Conditioner",
    category: "appliances",
    condition: "new",
    priceUSD: 420,
    priceSLL: 8820000,
    location: "Freetown",
    images: ["/professional-kitchen-range.jpg"],
    videos: [],
    description:
      "Havells Lloyd 9000 BTU inverter split air conditioner. Energy saving, perfect for Sierra Leone climate. Installation available.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-20T00:00:00Z",
  },
  {
    id: "lg-3",
    title: "Samsung 55 Inch Smart TV",
    category: "electronics",
    condition: "new",
    priceUSD: 650,
    priceSLL: 13650000,
    location: "Freetown",
    images: ["/large-oled-television.jpg"],
    videos: [],
    description:
      "55-inch Samsung Smart TV with 4K resolution. Brand new, sealed box. Perfect picture quality, internet ready.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-02-25T00:00:00Z",
  },
  {
    id: "lg-4",
    title: "5KVA Digital Voltage Stabilizer",
    category: "electronics",
    condition: "new",
    priceUSD: 350,
    priceSLL: 7350000,
    location: "Freetown",
    images: ["/murano-glass-chandelier.jpg"],
    videos: [],
    description:
      "5KVA digital voltage stabilizer (80V-250V). Essential for Sierra Leone power fluctuations. Protects all appliances.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-03-01T00:00:00Z",
  },
  {
    id: "lg-5",
    title: "Modern Leather Living Room Set",
    category: "furniture",
    condition: "like-new",
    priceUSD: 1200,
    priceSLL: 25200000,
    location: "Freetown",
    images: ["/italian-leather-sofa.jpg"],
    videos: [],
    description: "Beautiful leather living room furniture set. 3-seater sofa, 2 armchairs, center table. Barely used.",
    sellerId: "2",
    sellerName: "Mohamed Kamara",
    sellerEmail: "agent@rexyyeign.sl",
    sellerPhone: "+232 79 258 258",
    status: "approved",
    is_featured: false,
    created_at: "2025-03-05T00:00:00Z",
  },
]

// Mock job listings - Sierra Leone context
export const mockJobs: JobListing[] = [
  {
    id: "JOB001",
    title: "Sales Executive",
    company: "Insons Ltd",
    location: "Freetown",
    type: "full-time",
    salary: "Negotiable",
    description: "Responsible for driving sales of home appliances and electronics.",
    requirements: ["Bachelor's degree", "2+ years sales experience", "Excellent communication"],
    contactEmail: "hr@insons.sl",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-30",
  },
  {
    id: "JOB002",
    title: "Real Estate Agent",
    company: "VSL Property",
    location: "Freetown",
    type: "contract",
    salary: "Commission based",
    description: "Handle property listings, sales, and client viewings in the Freetown area.",
    requirements: ["Experience in property sales", "Driver's license", "Strong negotiation skills"],
    contactEmail: "recruit@vslproperty.com",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-15",
  },
  {
    id: "JOB003",
    title: "Auto Mechanic",
    company: "Salone Auto Repairs",
    location: "Bo Town",
    type: "full-time",
    salary: "SLL 3,000,000/month",
    description: "Maintain and repair vehicles for clients and dealerships.",
    requirements: ["Technical certificate in auto mechanics", "At least 3 years' experience"],
    contactEmail: "jobs@saloneauto.sl",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-25",
  },
  {
    id: "JOB004",
    title: "Digital Marketing Intern",
    company: "Rexyyeign Company Ltd",
    location: "Freetown",
    type: "internship",
    salary: "Allowance provided",
    description: "Assist with social media and digital campaigns for the Rexyyeign platform.",
    requirements: ["Social media skills", "Basic Canva or Photoshop knowledge"],
    contactEmail: "hr@rexyyeign.com",
    posterId: "1",
    status: "approved",
    postedDate: "2025-11-01",
  },
  {
    id: "JOB005",
    title: "Car Sales Representative",
    company: "Sierra Motors",
    location: "Lumley, Freetown",
    type: "full-time",
    salary: "Commission + Basic Salary",
    description: "Engage clients and close sales of imported vehicles.",
    requirements: ["Sales background", "Valid driver's license", "Customer service skills"],
    contactEmail: "sales@sierra-motors.sl",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-05",
  },
  {
    id: "JOB006",
    title: "Office Administrator",
    company: "Global Salone",
    location: "Freetown",
    type: "full-time",
    salary: "SLL 4,500,000/month",
    description: "Manage office documentation, scheduling, and client communication.",
    requirements: ["Diploma in Administration", "Computer literacy"],
    contactEmail: "admin@globalsalone.com",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-18",
  },
  {
    id: "JOB007",
    title: "Graphic Designer",
    company: "Elite Interiors",
    location: "Freetown",
    type: "contract",
    salary: "Project based",
    description: "Design product brochures and marketing visuals for home décor collections.",
    requirements: ["Experience with Adobe Suite", "Creative portfolio required"],
    contactEmail: "design@eliteinteriors.sl",
    posterId: "2",
    status: "approved",
    postedDate: "2025-09-29",
  },
  {
    id: "JOB008",
    title: "Customer Support Officer",
    company: "Rexyyeign Company Ltd",
    location: "Remote / Freetown",
    type: "full-time",
    salary: "SLL 5,000,000/month",
    description: "Handle user inquiries, support tenants, landlords, and buyers on the platform.",
    requirements: ["Fluent English & Krio", "Tech-savvy", "Good communication"],
    contactEmail: "support@rexyyeign.com",
    posterId: "1",
    status: "approved",
    postedDate: "2025-11-05",
  },
  {
    id: "JOB009",
    title: "Front Desk Receptionist",
    company: "Kabor Properties",
    location: "Freetown",
    type: "full-time",
    salary: "SLL 3,500,000/month",
    description: "Receive guests and manage daily office communication.",
    requirements: ["Friendly personality", "Basic computer skills", "Fluent English"],
    contactEmail: "hr@kaborproperties.com",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-09",
  },
  {
    id: "JOB010",
    title: "IT Support Technician",
    company: "Tech World SL",
    location: "Freetown",
    type: "full-time",
    salary: "SLL 6,000,000/month",
    description: "Provide technical support and troubleshooting for company systems.",
    requirements: ["Diploma in IT or related field", "1+ years of experience"],
    contactEmail: "careers@techworld.sl",
    posterId: "2",
    status: "approved",
    postedDate: "2025-10-22",
  },
]

export const mockJobApplications: JobApplication[] = [
  {
    id: "app-1",
    jobId: "JOB001",
    applicantId: "5",
    applicantName: "Aminata Koroma",
    coverLetter: "I am very interested in the Sales Executive position at Insons Ltd...",
    resumeUrl: "/mock-resumes/aminata-koroma.pdf",
    status: "pending",
    created_at: "2025-11-10T10:00:00Z",
  },
]

export const mockPayments: Payment[] = [
  {
    id: "pay-1",
    userId: "4",
    listingId: "re-1",
    amountUSD: 50,
    paymentType: "featured_listing",
    status: "completed",
    created_at: "2025-01-15T00:00:00Z",
  },
]

export const mockAffiliateReferrals: AffiliateReferral[] = [
  {
    id: "ref-1",
    referrerId: "6",
    referredUserId: "5",
    commissionEarned: 25,
    status: "paid",
    created_at: "2025-01-25T00:00:00Z",
  },
]

// Mock entrepreneur profiles
export const mockEntrepreneurs: EntrepreneurProfile[] = [
  {
    id: "ent-1",
    userId: "7",
    businessName: "Aisha's Cake Haven",
    entrepreneurName: "Aisha Bangura",
    location: "Freetown",
    district: "Western Urban",
    businessStory: "I'm Aisha, a passionate baker from Freetown. For the past 3 years, I've been making custom cakes for weddings, birthdays, and special occasions. My small kitchen setup has served me well, but I need a proper oven to scale up production and serve more customers. With your support, I can buy the equipment needed to expand and create jobs for two young apprentices.",
    fundingGoal: 1500,
    fundingRaised: 450,
    images: ["/professional-kitchen-range.jpg"],
    businessType: "retail",
    status: "approved",
    created_at: "2025-11-01T00:00:00Z",
  },
  {
    id: "ent-2",
    userId: "8",
    businessName: "TechFix Solutions",
    entrepreneurName: "Mohamed Conteh",
    location: "Bo",
    district: "Bo",
    businessStory: "Hi, I'm Mohamed from Bo. I repair phones, laptops, and computers. Many people in my community can't afford to send their devices to Freetown for repairs. I need a new laptop to run diagnostic software and better tools to fix more complex issues. This will help me serve more customers and train a young apprentice.",
    fundingGoal: 2000,
    fundingRaised: 800,
    images: ["/large-oled-television.jpg"],
    businessType: "services",
    status: "approved",
    created_at: "2025-11-05T00:00:00Z",
  },
  {
    id: "ent-3",
    userId: "9",
    businessName: "Green Leaf Farms",
    entrepreneurName: "Fatmata Kamara",
    location: "Makeni",
    district: "Bombali",
    businessStory: "I'm Fatmata, a farmer in Makeni. I grow vegetables and herbs using sustainable methods. My small plot produces enough for local markets, but I need better irrigation equipment to expand and provide consistent supply to restaurants. Your support will help me grow more food and create opportunities for other young farmers.",
    fundingGoal: 1000,
    fundingRaised: 300,
    images: ["/farmland-highland-sierra-leone.jpg"],
    businessType: "agriculture",
    status: "approved",
    created_at: "2025-11-10T00:00:00Z",
  },
  {
    id: "ent-4",
    userId: "10",
    businessName: "Sierra Crafts Collective",
    entrepreneurName: "Ibrahim Sesay",
    location: "Kenema",
    district: "Kenema",
    businessStory: "Hello, I'm Ibrahim from Kenema. I make traditional Sierra Leonean crafts - baskets, jewelry, and home decor. Tourism is growing, but I need materials and tools to produce more items. With your help, I can create a small workshop and employ three young artisans from my community.",
    fundingGoal: 2500,
    fundingRaised: 1200,
    images: ["/italian-leather-sofa.jpg"],
    businessType: "manufacturing",
    status: "approved",
    created_at: "2025-11-15T00:00:00Z",
  },
]

// Mock entrepreneur updates
export const mockEntrepreneurUpdates: EntrepreneurUpdate[] = [
  {
    id: "update-1",
    entrepreneurId: "ent-1",
    title: "First Week with New Equipment",
    content: "Thank you to everyone who contributed! I used the funds to buy a professional oven. My first batch of cakes came out perfect. Already have orders for 3 weddings next month!",
    images: ["/professional-kitchen-range.jpg"],
    created_at: "2025-11-20T00:00:00Z",
  },
  {
    id: "update-2",
    entrepreneurId: "ent-2",
    title: "Laptop Purchase Complete",
    content: "Got the new laptop yesterday! Already diagnosed and fixed 5 computers today. The diagnostic software is amazing. Planning to start apprentice training next week.",
    created_at: "2025-11-18T00:00:00Z",
  },
]

// Mock contributions
export const mockContributions: Contribution[] = [
  {
    id: "contrib-1",
    entrepreneurId: "ent-1",
    supporterId: "3",
    amountUSD: 100,
    message: "So proud of what you're building! Keep going!",
    status: "completed",
    created_at: "2025-11-12T00:00:00Z",
  },
  {
    id: "contrib-2",
    entrepreneurId: "ent-1",
    supporterId: "5",
    amountUSD: 50,
    message: "Love supporting local businesses. Your cakes look amazing!",
    status: "completed",
    created_at: "2025-11-14T00:00:00Z",
  },
]

export const mockMessages: Message[] = [
  {
    id: "msg-1",
    fromId: "3",
    toId: "4",
    listingId: "re-1",
    listingType: "real-estate",
    subject: "Inquiry about Lumley Road Property",
    content: "Hi, I'm interested in viewing the 5 bedroom house at Lumley Road. When would be a good time?",
    timestamp: new Date("2025-02-01T10:30:00Z"),
    read: false,
  },
  {
    id: "msg-2",
    fromId: "4",
    toId: "3",
    listingId: "re-1",
    listingType: "real-estate",
    subject: "Re: Inquiry about Lumley Road Property",
    content:
      "Hello Fatmata! Thanks for your interest. I'm available tomorrow afternoon around 2pm. Would that work for you?",
    timestamp: new Date("2025-02-01T14:15:00Z"),
    read: true,
  },
  {
    id: "msg-3",
    fromId: "5",
    toId: "2",
    listingId: "JOB001",
    listingType: "job",
    subject: "Application for Sales Executive Position",
    content:
      "Good day, I have submitted my application for the Sales Executive role at Insons Ltd. Looking forward to hearing from you.",
    timestamp: new Date("2025-02-05T09:00:00Z"),
    read: false,
  },
  {
    id: "msg-4",
    fromId: "3",
    toId: "2",
    listingId: "car-1",
    listingType: "car",
    subject: "Toyota Land Cruiser Inquiry",
    content: "Hello, is the Land Cruiser still available? Can I come for a test drive this weekend?",
    timestamp: new Date("2025-02-08T16:45:00Z"),
    read: true,
  },
  {
    id: "msg-5",
    fromId: "6",
    toId: "1",
    subject: "Affiliate Program Questions",
    content:
      "Hi Admin, I'd like to know more about the affiliate marketer program and commission structure. Can you provide details?",
    timestamp: new Date("2025-02-10T11:20:00Z"),
    read: false,
  },
]

// Utility function to format currency
export const formatCurrency = (usd: number, sll: number, showBoth = true) => {
  if (showBoth) {
    return `$${usd.toLocaleString()} (SLL ${sll.toLocaleString()})`
  }
  return `$${usd.toLocaleString()}`
}

// Utility function to convert USD to SLL (approximate rate: 21,000 SLL = 1 USD)
export const usdToSll = (usd: number) => Math.round(usd * 21000)

"use client"

import { useState } from "react"
import { RealEstateCard } from "@/components/real-estate-card"
import { mockRealEstate } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search } from "@/components/icons"

export default function RealEstatePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [districtFilter, setDistrictFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("price-asc")
  const [investmentFilter, setInvestmentFilter] = useState<string>("all")

  const filteredListings = mockRealEstate
    .filter((listing) => {
      const matchesSearch =
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = typeFilter === "all" || listing.type === typeFilter
      const matchesDistrict = districtFilter === "all" || listing.district === districtFilter
      const matchesInvestment = investmentFilter === "all" || 
        (investmentFilter === "investment" && listing.investmentEnabled) ||
        (investmentFilter === "no-investment" && !listing.investmentEnabled)
      return matchesSearch && matchesType && matchesDistrict && matchesInvestment
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.priceUSD - b.priceUSD
        case "price-desc":
          return b.priceUSD - a.priceUSD
        case "size-desc":
          return b.size - a.size
        case "roi-desc":
          return (b.expectedReturn || 0) - (a.expectedReturn || 0)
        default:
          return 0
      }
    })

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Real Estate in Sierra Leone</h1>
          <p className="text-lg text-muted-foreground">{"Find properties across Freetown, Bo, Kenema, and more"}</p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid md:grid-cols-6 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger>
                <SelectValue placeholder="District" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                <SelectItem value="Western Area">Western Area</SelectItem>
                <SelectItem value="Southern Province">Southern Province</SelectItem>
                <SelectItem value="Northern Province">Northern Province</SelectItem>
                <SelectItem value="Eastern Province">Eastern Province</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
                <SelectItem value="lease">For Lease</SelectItem>
              </SelectContent>
            </Select>

            <Select value={investmentFilter} onValueChange={setInvestmentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Investment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Properties</SelectItem>
                <SelectItem value="investment">Investment Opportunities</SelectItem>
                <SelectItem value="no-investment">Regular Properties</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="size-desc">Size: Largest First</SelectItem>
                <SelectItem value="roi-desc">ROI: Highest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Listings Grid */}
        {filteredListings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <RealEstateCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No properties found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSearchQuery("")
                setTypeFilter("all")
                setDistrictFilter("all")
                setInvestmentFilter("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}

"use client"

import { useState } from "react"
import { EntrepreneurCard } from "@/components/entrepreneur-card"
import { mockEntrepreneurs } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search } from "@/components/icons"

export default function LuxuryGoodsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState<string>("all")
  const [businessTypeFilter, setBusinessTypeFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("funding-needed")

  const filteredItems = mockEntrepreneurs
    .filter((item) => {
      const matchesSearch = item.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.businessStory.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesLocation = locationFilter === "all" || item.location === locationFilter
      const matchesBusinessType = businessTypeFilter === "all" || item.businessType === businessTypeFilter
      return matchesSearch && matchesLocation && matchesBusinessType
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "funding-needed":
          return (a.fundingGoal - a.fundingRaised) - (b.fundingGoal - b.fundingRaised)
        case "funding-raised":
          return b.fundingRaised - a.fundingRaised
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        default:
          return 0
      }
    })

  return (
    <div className="min-h-screen bg-background">
      {/* Header component is removed in updates */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Youth Entrepreneurship</h1>
          <p className="text-lg text-muted-foreground">
            {"Discover young entrepreneurs across Sierra Leone. Support their dreams with small investments."}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search entrepreneurs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Freetown">Freetown</SelectItem>
                <SelectItem value="Bo">Bo</SelectItem>
                <SelectItem value="Makeni">Makeni</SelectItem>
                <SelectItem value="Kenema">Kenema</SelectItem>
              </SelectContent>
            </Select>

            <Select value={businessTypeFilter} onValueChange={setBusinessTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Business Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="services">Services</SelectItem>
                <SelectItem value="agriculture">Agriculture</SelectItem>
                <SelectItem value="tech">Tech</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="funding-needed">Most Needed</SelectItem>
                <SelectItem value="funding-raised">Most Raised</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <EntrepreneurCard key={item.id} entrepreneur={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No items found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
                setConditionFilter("all")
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

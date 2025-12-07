import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Heart, Sprout, Briefcase, Building2, Gem, Car, Brain, Shield, TrendingUp } from "@/components/icons"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance mb-6">
              Invest in Sierra Leone's Future
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {
                "Join the diaspora revolution. Invest in USDC-powered opportunities across agriculture, real estate, education, health, jobs, luxury goods, and automotive sectors. Create lasting impact while building wealth with Sierra Leone's youth entrepreneurs."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/public-preview">
                <Button size="lg" className="w-full sm:w-auto">
                  View Impact Dashboard
                </Button>
              </Link>
              <Link href="/jobs">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Browse Jobs
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Start Investing
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Investment Sectors Grid */}
        <section id="sectors" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Investment Sectors in Sierra Leone</h2>
            <p className="text-lg text-muted-foreground">{"Discover high-impact opportunities across diverse sectors. Each investment supports youth entrepreneurs and drives sustainable development."}</p>
          </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              <Link href="/agriculture">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Sprout className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Agriculture & AgriTech</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Invest in smart irrigation, digital marketplaces, and climate-smart farming. Sierra Leone's 5.4M hectares of arable land offer massive potential for youth-led agricultural transformation."}
                     </p>
                     <div className="text-xs text-accent font-medium">High Growth • Food Security • Job Creation</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/real-estate">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Building2 className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Real Estate</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Growing urban centers in Freetown, Bo, and Kenema present opportunities in residential, commercial, and tourism properties. Invest in Sierra Leone's expanding property market."}
                     </p>
                     <div className="text-xs text-accent font-medium">Urban Growth • Tourism • Long-term Returns</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/education">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Education</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Support edtech innovations, school infrastructure, and skill development. With 75% of population under 35, investing in education creates lasting generational impact."}
                     </p>
                     <div className="text-xs text-accent font-medium">Youth Development • Digital Learning • Social Impact</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/health">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Heart className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Healthcare</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Fund telemedicine, primary healthcare, and wellness services. Sierra Leone's $136M health investment drive needs innovative solutions for universal healthcare coverage."}
                     </p>
                     <div className="text-xs text-accent font-medium">Universal Coverage • Telemedicine • Community Health</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/jobs">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Briefcase className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Jobs & Employment</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Support job creation initiatives and workforce development. With projected 4.6% GDP growth, Sierra Leone's private sector reforms create entrepreneurial opportunities."}
                     </p>
                     <div className="text-xs text-accent font-medium">Economic Growth • Skills Training • Entrepreneurship</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/luxury-goods">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Gem className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Luxury Goods</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Invest in premium leather goods, jewelry, and collectibles. Sierra Leone's growing middle class and diaspora demand create opportunities in luxury markets."}
                     </p>
                     <div className="text-xs text-accent font-medium">Premium Market • Cultural Heritage • Export Potential</div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/cars">
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Car className="h-6 w-6 text-accent" />
                    </div>
                     <h3 className="text-xl font-semibold mb-2">Automotive</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                       {"Support electric vehicles, manufacturing, and mobility solutions. Africa's automotive growth and Sierra Leone's strategic location offer investment potential."}
                     </p>
                     <div className="text-xs text-accent font-medium">Green Mobility • Manufacturing • Transportation</div>
                  </CardContent>
                </Card>
              </Link>
           </div>
        </section>

        {/* AI-Powered Investment Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">AI-Powered Investment Intelligence</h2>
                <p className="text-lg text-muted-foreground">Advanced AI algorithms for discovery, due diligence, and risk scoring</p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Smart Discovery</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"AI algorithms analyze market trends, social sentiment, and economic data to identify high-potential investment opportunities across all sectors."}
                   </p>
                </div>

                <div className="text-center">
                  <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Automated Due Diligence</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"Comprehensive analysis of team, market, financial, technical, and legal aspects. Save 80% of due diligence time with AI automation."}
                   </p>
                </div>

                 <div className="text-center">
                   <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <TrendingUp className="h-8 w-8 text-primary" />
                   </div>
                   <h3 className="text-lg font-semibold mb-2">Advanced Risk Scoring</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"SeC FiT Pro framework evaluates security, compliance, finance, technology, protocol, and operations risks with 95% accuracy."}
                   </p>
                 </div>

                 <div className="text-center">
                   <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl font-bold">🎯</span>
                   </div>
                   <h3 className="text-lg font-semibold mb-2">Personalized Insights</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"Tailored recommendations based on your risk tolerance, investment goals, and preferences. AI learns from your investment patterns."}
                   </p>
                 </div>
             </div>
          </div>
        </section>

        {/* Why Invest Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-6xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Why Diaspora Investors Choose Sierra Leone</h2>
                <p className="text-lg text-muted-foreground">Join thousands of diaspora investors building wealth while creating impact in their homeland</p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">🌍</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Cultural Connection</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"Invest in projects that resonate with your heritage. Support youth entrepreneurs who share your values and vision for Sierra Leone's future."}
                   </p>
                </div>

                <div className="text-center">
                  <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">📈</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">High Growth Potential</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"Projected 4.6% GDP growth by 2027. Strategic location, abundant resources, and government reforms create exceptional investment opportunities."}
                   </p>
                </div>

                 <div className="text-center">
                   <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl font-bold">💎</span>
                   </div>
                   <h3 className="text-lg font-semibold mb-2">USDC-Powered Security</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"Invest in USDC - fully reserved & audited stablecoin. Transaction costs <$0.01, settles in <2 seconds. Smart contracts ensure transparency."}
                   </p>
                 </div>

                 <div className="text-center">
                   <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <span className="text-2xl font-bold">👥</span>
                   </div>
                   <h3 className="text-lg font-semibold mb-2">Youth-Led Innovation</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     {"75% of population under 35. Invest in dynamic youth entrepreneurs driving innovation across agriculture, tech, healthcare, and more."}
                   </p>
                 </div>
             </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Rexyyeign Company Ltd. All rights reserved.</p>
            <p className="mt-2">Freetown, Sierra Leone | +232 78 353693 </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

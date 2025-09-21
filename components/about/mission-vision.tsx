import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Mission & Vision</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Driven by purpose and guided by our vision for the future of engineering services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <Card className="text-center bg-background hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                To deliver high-quality engineering services that exceed client expectations through innovative
                solutions, skilled craftsmanship, and unwavering commitment to excellence in every project we undertake.
              </p>
            </CardContent>
          </Card>

          {/* Vision */}
          <Card className="text-center bg-background hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                To become the most reliable and innovative engineering service provider in the region, setting new
                standards for quality, efficiency, and customer satisfaction in the construction and contracting
                industry.
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="text-center bg-background hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Integrity, quality, innovation, and customer-centricity form the foundation of everything we do. We
                believe in building lasting relationships through trust, transparency, and exceptional service delivery.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

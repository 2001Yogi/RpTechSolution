import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, MessageCircle, Mail } from "lucide-react"

export function ServicesCTA() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="text-center shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Start Your Project?
            </CardTitle>
            <CardDescription className="text-lg">
              Get in touch with our experts for a free consultation and detailed quote
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Mail className="w-5 h-5 mr-2" />
                Request Quote
              </Button>
              <Button size="lg" variant="secondary">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-green-500 text-green-600 hover:bg-green-50 bg-transparent"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Available 24/7 for emergency services • Free site visits • Competitive pricing
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

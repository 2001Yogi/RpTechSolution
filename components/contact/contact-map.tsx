export function ContactMap() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Find Our Office</h2>
          <p className="text-lg text-muted-foreground">
            Visit us at our office for in-person consultations and project discussions
          </p>
        </div>

        <div className="bg-background rounded-lg overflow-hidden shadow-lg">
          <div className="aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.7373258487!2d73.20812!3d22.3072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0x93b9b0e8b8b8b8b8!2sVadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1635678901234!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RP Tech Solutions Office Location"
            />
          </div>

          <div className="p-6 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Address</h3>
                <p className="text-sm text-muted-foreground">
                  GF, Fortune Gateway, Nr Channi Jakat Naka, Channi, Vadodara, Gujarat - 391740
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Directions</h3>
                <p className="text-sm text-muted-foreground">
                  Near Channi Jakat Naka and easily accessible by public transport
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Parking</h3>
                <p className="text-sm text-muted-foreground">Free parking available for client visits</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

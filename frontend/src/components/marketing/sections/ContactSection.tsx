import { Button } from '@/components/ui/button';
import { Mail, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get in <span className="text-brand-green">Touch</span>
            </h2>
            <p className="text-lg text-foreground/70">
              Interested in stocking or distributing Khari Soda? Connect with
              us to explore business opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contact Details */}
            <div className="space-y-6 fade-in">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Address
                  </h3>
                  <p className="text-foreground/70">
                    123 Refreshment Street, Mumbai, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <p className="text-foreground/70">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <p className="text-foreground/70">contact@kharisoda.com</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-brand-green/10 to-brand-yellow/10 p-8 rounded-2xl fade-in-delay">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Partner?
              </h3>
              <p className="text-foreground/70 mb-6">
                Join us in bringing authentic refreshment to your community.
              </p>
              <Button
                size="lg"
                className="w-full bg-brand-green hover:bg-brand-green/90 text-white rounded-full shadow-soft"
              >
                Bring Refreshment to Your Area
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

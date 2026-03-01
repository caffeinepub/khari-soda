import { SiFacebook, SiInstagram, SiX, SiYoutube } from 'react-icons/si';

const quickLinks = ['Home', 'About', 'Flavours', 'Contact'];
const legalLinks = ['Privacy Policy', 'Terms & Conditions'];
const socialLinks = [
  { icon: SiFacebook, href: '#', label: 'Facebook' },
  { icon: SiInstagram, href: '#', label: 'Instagram' },
  { icon: SiX, href: '#', label: 'X' },
  { icon: SiYoutube, href: '#', label: 'YouTube' },
];

export function Footer() {
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'khari-soda'
  );

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/brand-bottle-icon.dim_256x256.png"
                alt="Khari Soda"
                className="h-10 w-10"
              />
              <span className="text-xl font-bold text-brand-green">
                Khari Soda
              </span>
            </div>
            <p className="text-foreground/70 italic">
              Traditional Fizz for Modern Taste
            </p>
          </div>

          {/* Column 2: Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-foreground/70 hover:text-brand-green transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-2">
              {legalLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-foreground/60 hover:text-brand-green transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Social */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
          <p>© {new Date().getFullYear()} Khari Soda. All Rights Reserved.</p>
          <p>
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

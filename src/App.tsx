// 📁 src/App.tsx - Version pour S Club 81 Lombers
import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Mail, Clock, ChevronRight, Users, Gift, Shield, Heart } from 'lucide-react';
import { siteConfig } from './config/siteConfig';

export default function App() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!ageVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-zinc-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-light text-violet-300 mb-2 tracking-wide">
              {siteConfig.clubName}
            </h1>
            <p className="text-zinc-400 text-sm">{siteConfig.city}</p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-4">
              <p className="text-zinc-300 text-sm leading-relaxed">
                Ce site est exclusivement réservé à un public majeur et averti.
              </p>
            </div>
            
            <div className="text-zinc-400 text-xs leading-relaxed space-y-3">
              <p>En accédant à ce site, je certifie :</p>
              <ul className="space-y-2 pl-4">
                <li>• Avoir atteint l'âge de majorité légale dans mon pays</li>
                <li>• Être averti du caractère érotique du contenu</li>
                <li>• Avoir mis en place les moyens nécessaires pour empêcher l'accès aux mineurs</li>
                <li>• Consulter ce site à titre personnel</li>
              </ul>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setAgeVerified(true)}
                className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white py-3 rounded-lg transition-all duration-300 font-light tracking-wide"
              >
                J'accepte
              </button>
              <button
                onClick={() => window.location.href = 'https://www.google.com'}
                className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-400 py-3 rounded-lg transition-all duration-300 font-light tracking-wide border border-white/10"
              >
                Quitter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: '2 Espaces', href: '#espaces' },
    { label: 'Entrée Gratuite', href: '#gratuite' },
    { label: 'Équipements', href: '#equipements' },
    { label: 'Événements', href: '#evenements' },
    { label: 'Tarifs', href: '#tarifs' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-zinc-900/95 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-light tracking-wider text-violet-300">
                {siteConfig.clubName}
              </h1>
              <p className="text-xs text-zinc-500 font-light">{siteConfig.positioning}</p>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-light text-zinc-400 hover:text-violet-300 transition-colors duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-zinc-400 hover:text-violet-300"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-white/5">
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm font-light text-zinc-400 hover:text-violet-300 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-violet-950/20 to-zinc-800"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.08),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.06),transparent_40%)]"></div>
        
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="text-6xl">🎭</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extralight text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-300 to-violet-300 mb-6 tracking-wide">
            {siteConfig.hero.title}
          </h2>
          <p className="text-xl md:text-2xl text-zinc-300 font-light mb-8 leading-relaxed">
            {siteConfig.hero.subtitle}
          </p>
          <p className="text-lg text-zinc-400 font-light mb-4 max-w-2xl mx-auto italic">
            {siteConfig.hero.tagline}
          </p>
          <p className="text-base text-zinc-500 font-light mb-12 max-w-2xl mx-auto">
            {siteConfig.tone.promise}
          </p>
          <a
            href="#espaces"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#espaces')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 via-purple-600 to-violet-700 hover:from-violet-700 hover:via-purple-700 hover:to-violet-800 text-white px-8 py-4 rounded-lg transition-all duration-300 font-light tracking-wide shadow-lg shadow-violet-900/30"
          >
            {siteConfig.hero.cta}
            <ChevronRight size={20} />
          </a>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {siteConfig.values.map((value, idx) => (
              <div 
                key={idx}
                className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-center hover:border-violet-500/30 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{value.icon}</div>
                <p className="text-zinc-400 text-xs font-light">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Spaces Section - Unique S Club 81 */}
      {siteConfig.twoSpaces && (
        <section id="espaces" className="py-24 bg-zinc-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent"></div>
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-light bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent mb-4">
                {siteConfig.twoSpaces.title}
              </h3>
              <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed text-lg">
                {siteConfig.twoSpaces.description}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {siteConfig.twoSpaces.spaces.map((space, idx) => (
                <div 
                  key={idx}
                  className="bg-gradient-to-br from-zinc-800/80 to-violet-950/20 rounded-2xl p-8 border border-violet-500/10 shadow-xl hover:shadow-2xl hover:shadow-violet-900/20 transition-all duration-500"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-6xl">{space.icon}</div>
                    <div>
                      <h4 className="text-2xl font-light text-violet-300 mb-1">{space.name}</h4>
                      <p className="text-purple-300 text-lg font-light">{space.surface}</p>
                    </div>
                  </div>
                  <p className="text-zinc-300 leading-relaxed">{space.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Free Entry Section - Unique S Club 81 */}
      {siteConfig.freeEntry && (
        <section id="gratuite" className="py-24 bg-zinc-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-500/10 rounded-full mb-6">
                <Gift className="text-violet-400" size={32} />
              </div>
              <h3 className="text-4xl font-light bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent mb-4">
                {siteConfig.freeEntry.title}
              </h3>
              <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed text-lg">
                {siteConfig.freeEntry.description}
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-zinc-800/80 to-violet-950/20 rounded-2xl p-8 border border-violet-500/10 shadow-xl">
                <div className="space-y-4">
                  {siteConfig.freeEntry.conditions.map((condition, idx) => (
                    <div 
                      key={idx}
                      className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0"
                    >
                      <div>
                        <p className="text-zinc-300 font-light text-lg">{condition.category}</p>
                        <p className="text-zinc-500 text-sm">{condition.note}</p>
                      </div>
                      <div className={`text-2xl font-light ${condition.price === 'GRATUIT' ? 'text-green-400' : 'text-violet-300'}`}>
                        {condition.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent mb-12 text-center">
            Le S Club 81
          </h3>
          
          <div className="bg-gradient-to-br from-zinc-800/80 to-violet-950/20 rounded-2xl p-8 border border-violet-500/10 shadow-xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-violet-300 font-light mb-2">Public</p>
                <p className="text-2xl text-purple-300">{siteConfig.audience.primary}</p>
              </div>
              <div className="text-center">
                <p className="text-violet-300 font-light mb-2">Clientèle</p>
                <p className="text-xl text-purple-300">{siteConfig.audience.secondary}</p>
              </div>
              <div className="text-center">
                <p className="text-violet-300 font-light mb-2">Esprit</p>
                <p className="text-xl text-purple-300">{siteConfig.tone.keywords.slice(0, 3).join(' • ')}</p>
              </div>
            </div>
            <p className="text-zinc-400 text-sm mt-6 text-center italic">
              {siteConfig.audience.philosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Spaces Section */}
      <section id="equipements" className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent mb-4 text-center">
            Nos Équipements
          </h3>
          <p className="text-zinc-400 text-center mb-16 font-light italic">
            900 m² d'espaces ludiques et conviviaux
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {siteConfig.spaces.map((space, idx) => (
              <div 
                key={idx}
                className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 hover:border-violet-500/30 hover:bg-gradient-to-br hover:from-zinc-900/80 hover:to-violet-950/20 transition-all duration-500 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {space.emoji}
                </div>
                <h4 className="text-xl font-light text-violet-300 mb-3 group-hover:text-purple-300 transition-colors">
                  {space.title}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  {space.description}
                </p>
                <p className="text-zinc-500 text-xs italic">
                  {space.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules Section - Unique S Club 81 */}
      {siteConfig.rules && (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-500/10 rounded-full mb-6">
                <Shield className="text-violet-400" size={32} />
              </div>
              <h3 className="text-4xl font-light bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent mb-4">
                {siteConfig.rules.title}
              </h3>
              <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed">
                {siteConfig.rules.description}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteConfig.rules.rules.map((rule, idx) => (
                <div 
                  key={idx}
                  className="bg-gradient-to-br from-zinc-800/80 to-violet-950/20 rounded-2xl p-6 border border-violet-500/10 shadow-xl hover:shadow-2xl hover:shadow-violet-900/20 transition-all duration-500 text-center"
                >
                  <div className="text-5xl mb-4">{rule.icon}</div>
                  <h4 className="text-xl font-light text-violet-300 mb-3">{rule.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{rule.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Events Section */}
      <section id="evenements" className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent mb-16 text-center">
            Nos Soirées
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {siteConfig.events.map((event, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-zinc-800 to-violet-950/30 border border-violet-500/20 rounded-xl p-8 hover:shadow-2xl hover:shadow-violet-900/20 transition-all duration-500"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 p-3 rounded-lg">
                    <Users className="text-violet-400" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-light text-violet-300 mb-2">{event.title}</h4>
                    <p className="text-purple-300 text-sm font-light">{event.schedule}</p>
                  </div>
                </div>
                <p className="text-zinc-300 mb-4 leading-relaxed">{event.description}</p>
                <p className="text-zinc-500 text-sm italic">{event.atmosphere}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="tarifs" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-6 relative">
          <h3 className="text-4xl font-light bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent mb-4 text-center">
            Nos Tarifs
          </h3>
          <p className="text-zinc-500 text-center mb-12 font-light">{siteConfig.pricing.includes}</p>
          
          <div className="bg-gradient-to-br from-zinc-800/80 to-violet-950/20 rounded-2xl p-8 border border-violet-500/10 shadow-xl">
            <div className="space-y-4">
              {siteConfig.pricing.standard.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0"
                >
                  <div>
                    <p className="text-zinc-300 font-light text-lg">{item.label}</p>
                    <p className="text-zinc-500 text-sm">{item.note}</p>
                  </div>
                  <div className={`text-3xl font-light ${item.price === 'GRATUIT' ? 'text-green-400' : 'text-violet-300'}`}>
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-4xl font-light bg-gradient-to-r from-violet-300 to-purple-300 bg-clip-text text-transparent mb-16 text-center">
            Nous Contacter
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-violet-500/10 p-3 rounded-lg">
                  <MapPin className="text-violet-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-violet-300 mb-2">Adresse</h4>
                  <p className="text-zinc-400 font-light leading-relaxed">
                    {siteConfig.contact.address.street}<br />
                    {siteConfig.contact.address.city}<br />
                    {siteConfig.contact.address.region}
                  </p>
                  <p className="text-zinc-500 text-sm mt-2">{siteConfig.contact.address.access}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-violet-500/10 p-3 rounded-lg">
                  <Phone className="text-violet-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-violet-300 mb-2">Téléphone</h4>
                  <p className="text-zinc-400 font-light">{siteConfig.contact.phone}</p>
                  <p className="text-zinc-500 text-sm mt-1">Philippe Notario</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-violet-500/10 p-3 rounded-lg">
                  <Clock className="text-violet-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-light text-violet-300 mb-2">Horaires</h4>
                  <div className="text-zinc-400 font-light space-y-1 text-sm">
                    {siteConfig.contact.hours.map((h, idx) => (
                      <p key={idx}>{h.day} : {h.time}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-800/50 border border-white/5 rounded-2xl p-8">
              <h4 className="text-2xl font-light text-violet-300 mb-6">Ouvert 7j/7 !</h4>
              <div className="space-y-4 text-zinc-400 font-light leading-relaxed text-sm">
                <p>Le S Club vous accueille tous les jours en après-midi et 3 soirées par semaine (jeudi, vendredi, samedi).</p>
                <p>Entrée GRATUITE permanente pour les dames, couples et travestis. Débutants bienvenus !</p>
                <p className="pt-4 border-t border-white/5">
                  {siteConfig.contact.parking}
                </p>
                <p className="pt-4 border-t border-white/5 text-xs italic text-zinc-500">
                  {siteConfig.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/5 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-light text-violet-300 mb-2">{siteConfig.clubName}</h2>
          <p className="text-zinc-500 text-sm font-light mb-6">{siteConfig.positioning}</p>
          <p className="text-zinc-600 text-xs font-light">
            © 2026 {siteConfig.clubName} - Site réservé aux adultes
          </p>
        </div>
      </footer>
    </div>
  );
}
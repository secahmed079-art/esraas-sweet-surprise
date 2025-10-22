import { Heart, Sparkles, Moon, Users, UtensilsCrossed } from "lucide-react";
import tulipHero from "@/assets/tulip-hero.jpg";
import tulipsPattern from "@/assets/tulips-pattern.jpg";
import couscous from "@/assets/couscous.jpg";
import watermelon from "@/assets/watermelon.jpg";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 240, 250, 0.9), rgba(255, 230, 245, 0.95)), url(${tulipHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${tulipsPattern})`,
              backgroundSize: '400px',
              backgroundRepeat: 'repeat',
            }}
          />
        </div>
        
        <div className="container relative z-10 text-center px-4 animate-fade-in">
          <div className="inline-block mb-6 floating">
            <Heart className="w-16 h-16 text-primary fill-primary" />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient">
            Esraa Ch
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/80 mb-8 font-playfair italic">
            The sweetest girl in the world 💕
          </p>
          <div className="flex items-center justify-center gap-2 text-lg text-muted-foreground">
            <Sparkles className="w-5 h-5 text-accent" />
            <span>With all my love, Souma</span>
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            About My Beautiful Esraa
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 animate-scale-in">
            <Card className="card-romantic hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-primary">Sweet Like Watermelon</h3>
                <p className="text-foreground/70">
                  Just like watermelon on a summer day - refreshing, sweet, and absolutely irresistible. You bring joy to everyone around you!
                </p>
              </CardContent>
            </Card>

            <Card className="card-romantic hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-accent">Brilliant Engineer</h3>
                <p className="text-foreground/70">
                  Smart, talented, and dedicated. Watching you work on your engineering projects fills me with pride every single day.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Family Section */}
      <section className="py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              Your Amazing Family
            </h2>
            <p className="text-xl text-muted-foreground">
              The beautiful people who make you who you are
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            <Card className="card-romantic text-center hover:shadow-[var(--shadow-glow)] transition-shadow">
              <CardContent className="p-6">
                <div className="text-5xl mb-4">👧</div>
                <h3 className="text-2xl font-semibold mb-2 text-primary">Safsoufa</h3>
                <p className="text-foreground/70">Your wonderful sister</p>
              </CardContent>
            </Card>

            <Card className="card-romantic text-center hover:shadow-[var(--shadow-glow)] transition-shadow">
              <CardContent className="p-6">
                <div className="text-5xl mb-4">👩</div>
                <h3 className="text-2xl font-semibold mb-2 text-primary">Mass</h3>
                <p className="text-foreground/70">Your loving mother</p>
              </CardContent>
            </Card>

            <Card className="card-romantic text-center hover:shadow-[var(--shadow-glow)] transition-shadow">
              <CardContent className="p-6">
                <div className="text-5xl mb-4">👨</div>
                <h3 className="text-2xl font-semibold mb-2 text-primary">Kamoula</h3>
                <p className="text-foreground/70">Your caring father</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Things You Love Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
            Things That Make You Happy
          </h2>

          <div className="grid md:grid-cols-2 gap-8 animate-scale-in">
            <Card className="card-romantic overflow-hidden hover:scale-105 transition-transform duration-300">
              <div 
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${couscous})` }}
              />
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <UtensilsCrossed className="w-6 h-6 text-accent" />
                  <h3 className="text-2xl font-semibold text-accent">Couscous</h3>
                </div>
                <p className="text-foreground/70">
                  Your favorite comfort food! Nothing beats a delicious plate of couscous to make your day better.
                </p>
              </CardContent>
            </Card>

            <Card className="card-romantic overflow-hidden hover:scale-105 transition-transform duration-300">
              <div 
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${watermelon})` }}
              />
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Heart className="w-6 h-6 text-primary fill-primary" />
                  <h3 className="text-2xl font-semibold text-primary">Sweet & Refreshing</h3>
                </div>
                <p className="text-foreground/70">
                  Just like watermelon - you're the perfect combination of sweetness and refreshing energy!
                </p>
              </CardContent>
            </Card>

            <Card className="card-romantic hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 floating">
                  <Moon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-primary">Love to Sleep</h3>
                <p className="text-foreground/70">
                  Your cozy sleep sessions are precious! Rest is important, and you deserve all the peaceful dreams. 💤
                </p>
              </CardContent>
            </Card>

            <Card className="card-romantic hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 floating" style={{ animationDelay: '1s' }}>
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-accent">Tulips</h3>
                <p className="text-foreground/70">
                  Beautiful tulips for a beautiful girl. Elegant, graceful, and full of life - just like you! 🌷
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Self-Care Reminders */}
      <section className="py-20 px-4">
        <div className="container max-w-3xl mx-auto">
          <div className="card-romantic p-8 md:p-12 pulse-glow">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gradient">
              Remember to Take Care of Yourself
            </h2>
            
            <div className="space-y-6 text-lg">
              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-primary fill-primary flex-shrink-0 mt-1" />
                <p className="text-foreground/80">
                  <strong className="text-primary">Rest when you need to:</strong> Your body and mind deserve breaks. Don't push yourself too hard, beautiful.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-accent fill-accent flex-shrink-0 mt-1" />
                <p className="text-foreground/80">
                  <strong className="text-accent">Eat well:</strong> Enjoy your couscous and stay nourished. Your energy and health matter so much!
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-primary fill-primary flex-shrink-0 mt-1" />
                <p className="text-foreground/80">
                  <strong className="text-primary">Take study breaks:</strong> Engineering is tough, but you're tougher! Remember to give your brilliant mind time to recharge.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-accent fill-accent flex-shrink-0 mt-1" />
                <p className="text-foreground/80">
                  <strong className="text-accent">Stay hydrated:</strong> Just like watermelon is mostly water, remember to drink plenty! 💧
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-primary fill-primary flex-shrink-0 mt-1" />
                <p className="text-foreground/80">
                  <strong className="text-primary">Smile often:</strong> Your smile lights up the world. Share it with everyone, especially yourself in the mirror!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Love Message */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-primary/10">
        <div className="container max-w-3xl mx-auto text-center animate-fade-in">
          <div className="inline-block mb-6 floating">
            <Heart className="w-20 h-20 text-primary fill-primary" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gradient">
            From Souma, With All My Love
          </h2>
          
          <div className="card-romantic p-8 md:p-12 space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed">
            <p className="font-playfair italic">
              Dear Esraa,
            </p>
            
            <p>
              Every day with you is a gift. Your sweetness, your intelligence, your dedication to your engineering studies - everything about you amazes me. You're as refreshing as watermelon on the hottest day, as beautiful as the tulips you love.
            </p>
            
            <p>
              I'm so proud of everything you accomplish. Remember that your family - Safsoufa, Mass, and Kamoula - love you deeply, and so do I.
            </p>
            
            <p>
              Never forget to take care of yourself. You deserve all the rest, all the couscous, all the happiness in the world. When you're tired, sleep. When you're stressed, take a break. You're doing amazing, and I believe in you.
            </p>
            
            <p className="text-2xl font-bold text-primary">
              You're my everything, Esraa. Keep shining, keep smiling, keep being the wonderful you! 💕
            </p>
            
            <p className="font-playfair italic text-accent">
              Forever yours,<br />
              Souma ♥
            </p>
          </div>

          <div className="mt-12 flex justify-center gap-3">
            <div className="floating" style={{ animationDelay: '0s' }}>
              <span className="text-4xl">🌷</span>
            </div>
            <div className="floating" style={{ animationDelay: '0.5s' }}>
              <span className="text-4xl">💕</span>
            </div>
            <div className="floating" style={{ animationDelay: '1s' }}>
              <span className="text-4xl">🌷</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

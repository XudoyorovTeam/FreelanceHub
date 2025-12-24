import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mail, MapPin, Phone, Send, Loader2, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Xabar Yuborildi!',
      description: "Xabaringizni oldik va tez orada javob beramiz.",
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsLoading(false);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@freelancehub.com', href: 'mailto:hello@freelancehub.com' },
    { icon: Phone, label: 'Telefon', value: '+998 90 123 45 67', href: 'tel:+998901234567' },
    { icon: MapPin, label: 'Manzil', value: 'Toshkent shahar, O\'zbekiston' },
  ];

  const features = [
    { icon: MessageSquare, title: 'Tezkor Javob', description: 'Odatda 24 soat ichida javob beramiz' },
    { icon: Clock, title: '24/7 Mavjud', description: 'Qo\'llab-quvvatlash jamoamiz doimo yordam berishga tayyor' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Biz Bilan Bog'laning
            </h1>
            <p className="text-lg text-muted-foreground">
              Savolingiz bormi yoki yordam kerakmi? Sizdan eshitishni xohlaymiz. 
              Xabar yuboring va imkon qadar tezroq javob beramiz.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Contact Cards */}
              {contactInfo.map((item) => (
                <Card key={item.label} className="shadow-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground mb-1">{item.label}</h3>
                        {item.href ? (
                          <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground text-sm">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Features */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-display font-semibold text-foreground mb-4">Nima Uchun Bog'lanasiz?</h3>
                <div className="space-y-4">
                  {features.map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                        <feature.icon className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground text-sm">{feature.title}</h4>
                        <p className="text-muted-foreground text-xs">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="font-display text-2xl">Xabar Yuboring</CardTitle>
                  <CardDescription>
                    Quyidagi formani to'ldiring va tez orada javob beramiz
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">To'liq Ism</Label>
                        <Input
                          id="name"
                          placeholder="Ism Familiya"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Manzil</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="siz@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Mavzu</Label>
                      <Input
                        id="subject"
                        placeholder="Qanday yordam bera olamiz?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Xabar</Label>
                      <Textarea
                        id="message"
                        placeholder="Savol yoki muammo haqida batafsil yozing..."
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isLoading}>
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Xabar Yuborish
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-80 bg-muted/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-transparent pointer-events-none z-10" />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191885.50263428!2d69.1393103!3d41.311151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2sus!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale opacity-80"
        />
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

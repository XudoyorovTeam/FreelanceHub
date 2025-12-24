import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Target, Heart, Globe, Users, Award, Zap, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    { icon: Heart, title: 'Sifat Birinchi', description: 'Biz mukammallikka ishonamiz. Platformamizdagi har bir frilanser eng yuqori darajadagi ko\'nikmalarga ega.' },
    { icon: Users, title: 'Hamjamiyat Asosida', description: 'Hamjamiyatimiz barcha ishlarimizning markazida. Biz hamkorlik va o\'zaro rivojlanishni qo\'llab-quvvatlaymiz.' },
    { icon: Globe, title: 'Global Qamrov', description: 'Dunyoning istalgan joyidan iste\'dod va imkoniyatlar bilan bog\'laning, geografik to\'siqlarni yengib o\'ting.' },
    { icon: Zap, title: 'Innovatsiya', description: 'Sizga yaxshiroq xizmat ko\'rsatish uchun platformamizni eng ilg\'or texnologiyalar bilan doimiy ravishda yaxshilaymiz.' },
  ];

  const team = [
    { name: 'Sara Chen', role: 'Bosh Direktor', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
    { name: 'Mixail Ross', role: 'Texnik Direktor', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
    { name: 'Emili Jonson', role: 'Dizayn Boshlig\'i', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' },
    { name: 'Devid Kim', role: 'Operatsiyalar Boshlig\'i', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              <span className="text-primary">Frilanserlik Ishining</span>{' '}
              Kelajagini Quramiz
            </h1>
            <p className="text-lg text-muted-foreground">
              FreelanceHub iste'dodli mutaxassislarni butun dunyo bo'ylab innovatsion bizneslar bilan bog'laydi. 
              Bizning maqsadimiz global ishchi kuchini yangi imkoniyatlar 
              va uzoq muddatli hamkorlik orqali kuchaytirish.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-primary text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                Bizning Maqsadimiz
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Raqamli Iqtisodiyotda Mutaxassislarni Rivojlantiramiz
              </h2>
              <p className="text-muted-foreground mb-6">
                Biz iste'dod chegaralarsiz bo'lishi kerak deb hisoblaymiz. Tokiodagi dizayner, 
                Berlindagi dasturchi yoki San-Paulodagi marketolog bo'lishingizdan qat'iy nazar, FreelanceHub sizga 
                ko'nikmalaringiz va maqsadlaringizga mos global imkoniyatlarni taqdim etadi.
              </p>
              <p className="text-muted-foreground">
                Bizneslar uchun biz tez va samarali ravishda ajoyib iste'dodlarni topish uchun ishonchli platforma, 
                hamkorlikni osonlashtiradigan va natijalarni o'lchanadigan vositalar bilan ta'minlaymiz.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop" 
                  alt="Jamoa hamkorligi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl gradient-primary shadow-glow flex items-center justify-center">
                <Award className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Bizning Asosiy Qadriyatlarimiz
            </h2>
            <p className="text-muted-foreground">
              FreelanceHub'da qiladigan barcha ishlarimizni shu tamoyillar boshqaradi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Bizning Jamoamiz
            </h2>
            <p className="text-muted-foreground">
              FreelanceHub ortidagi ishtiyoqli odamlar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative mb-4 mx-auto w-40 h-40 rounded-2xl overflow-hidden shadow-card group-hover:shadow-card-hover transition-all duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-display font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Hamjamiyatimizga Qo'shiling
          </h2>
          <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-8">
            Ish olishni yoki ish berishni xohlaysizmi, FreelanceHub sizga muvaffaqiyatga erishishda yordam berish uchun shu yerda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="secondary" size="xl" className="bg-background text-foreground hover:bg-slate-100">
                Bugun Boshlang
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

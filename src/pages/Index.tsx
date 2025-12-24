import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { JobCard } from '@/components/jobs/JobCard';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Project, User, projectApi, userApi } from '@/lib/api';
import { ArrowRight, Users, Briefcase, Shield, Zap, CheckCircle2 } from 'lucide-react';

const Index = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, usersData] = await Promise.all([
          projectApi.getAll(),
          userApi.getAll(),
        ]);
        setProjects(projectsData.slice(0, 6));
        setUsers(usersData);
      } catch (error) {
        console.error('Ma\'lumotlarni yuklashda xatolik:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const getAuthor = (authorId: string) => users.find((u) => u.id === authorId);

  const features = [
    { icon: Users, title: 'Eng Yaxshi Iste\'dodlar', description: 'Tajribali va tasdiqlangan frilanserlar bilan ishlang' },
    { icon: Shield, title: 'Xavfsiz To\'lovlar', description: 'Bosqichma-bosqich himoyalangan to\'lov tizimi' },
    { icon: Zap, title: 'Tezkor Moslashtirish', description: 'AI yordamida eng mos mutaxassisni toping' },
    { icon: Briefcase, title: 'Sifatli Ish', description: 'Kafolatlangan natijalar va nizolarni hal qilish' },
  ];

  const stats = [
    { value: '50K+', label: 'Frilanserlar' },
    { value: '10K+', label: 'Bajarilgan Loyihalar' },
    { value: '98%', label: 'Mamnunlik Darajasi' },
    { value: '$2M+', label: 'To\'langan Summalar' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 gradient-hero overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-primary text-sm font-medium mb-6 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              Dunyo bo'ylab 50,000+ mutaxassis ishonadi
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Loyihalaringiz Uchun{' '}
              <span className="text-primary">Eng Yaxshi Frilanserlar</span>{' '}
              Toping
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
              Malakali mutaxassislar bilan bog'laning, loyihalarni joylashtiring va g'oyalaringizni hayotga tatbiq eting. 
              Sifat va imkoniyatlar uchrashadigan bozor.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '300ms' }}>
              <Link to="/register">
                <Button variant="hero" size="xl">
                  Bepul Boshlash
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="outline-primary" size="xl">
                  Ishlarni Ko'rish
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nima Uchun FreelanceHub?
            </h2>
            <p className="text-muted-foreground text-lg">
              Yollash, ishlash va muvaffaqiyatga erishish uchun kerak bo'lgan hamma narsa — bitta platformada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Eng So'nggi Imkoniyatlar
              </h2>
              <p className="text-muted-foreground">
                Mijozlarimiz tomonidan joylangan eng yangi loyihalarni ko'ring
              </p>
            </div>
            <Link to="/jobs">
              <Button variant="outline-primary">
                Barcha Ishlar
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-card animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <JobCard
                  key={project.id}
                  project={project}
                  author={getAuthor(project.authorId)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Boshlashga Tayyormisiz?
          </h2>
          <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-8">
            Loyihalari uchun FreelanceHub'ga ishongan minglab frilanser va mijozlarga qo'shiling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="secondary" size="xl" className="bg-background text-foreground hover:bg-slate-100">
                Bepul Hisob Yaratish
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost" size="xl" className="text-primary-foreground border-2 border-primary-foreground/30 hover:bg-primary-foreground/10">
                Batafsil Ma'lumot
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

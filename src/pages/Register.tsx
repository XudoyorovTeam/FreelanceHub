import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Navbar } from '@/components/layout/Navbar';
import { userApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Briefcase, ArrowRight, User, Building } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phonenumber: '',
    address: '',
    role: 'Freelancer' as 'Freelancer' | 'Client',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Check if user already exists
      const users = await userApi.getAll();
      const existingUser = users.find(u => u.email.toLowerCase() === formData.email.toLowerCase());
      if (existingUser) {
        toast({ title: 'Xatolik', description: 'Bu email bilan hisob allaqachon mavjud', variant: 'destructive' });
        setIsLoading(false);
        return;
      }

      const newUser = await userApi.create(formData);
      login(newUser);
      toast({ title: 'Xush kelibsiz!', description: 'Hisobingiz muvaffaqiyatli yaratildi' });
      navigate('/jobs');
    } catch (error) {
      toast({ title: 'Xatolik', description: 'Hisob yaratishda xatolik. Qayta urinib ko\'ring.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />

      <div className="pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
              </div>
            </Link>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Hisob Yaratish
            </h1>
            <p className="text-muted-foreground">
              FreelanceHub'ga qo'shiling va sayohatingizni boshlang
            </p>
          </div>

          <Card className="shadow-card border-border/50">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl">Ro'yxatdan O'tish</CardTitle>
              <CardDescription>
                Hisob yaratish uchun ma'lumotlaringizni kiriting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role Selection */}
                <div className="space-y-3">
                  <Label>Men xohlayman:</Label>
                  <RadioGroup
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value as 'Freelancer' | 'Client' })}
                    className="grid grid-cols-2 gap-4"
                  >
                    <Label
                      htmlFor="freelancer"
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.role === 'Freelancer'
                          ? 'border-primary bg-emerald-50'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value="Freelancer" id="freelancer" className="sr-only" />
                      <User className={`w-6 h-6 ${formData.role === 'Freelancer' ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`font-medium ${formData.role === 'Freelancer' ? 'text-primary' : 'text-foreground'}`}>
                        Ish Topish
                      </span>
                      <span className="text-xs text-muted-foreground text-center">
                        Men frilanseraman
                      </span>
                    </Label>

                    <Label
                      htmlFor="client"
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.role === 'Client'
                          ? 'border-primary bg-emerald-50'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value="Client" id="client" className="sr-only" />
                      <Building className={`w-6 h-6 ${formData.role === 'Client' ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className={`font-medium ${formData.role === 'Client' ? 'text-primary' : 'text-foreground'}`}>
                        Ish Beruvchi
                      </span>
                      <span className="text-xs text-muted-foreground text-center">
                        Men mijozman
                      </span>
                    </Label>
                  </RadioGroup>
                </div>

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

                <div className="space-y-2">
                  <Label htmlFor="password">Parol</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon Raqam</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+998 90 123 45 67"
                      value={formData.phonenumber}
                      onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">Shahar</Label>
                    <Input
                      id="city"
                      placeholder="Toshkent"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="h-12"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-12" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Hisob Yaratish
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Hisobingiz bormi?{' '}
                  <Link to="/login" className="text-primary font-medium hover:underline">
                    Kirish
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;

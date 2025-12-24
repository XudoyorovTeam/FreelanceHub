import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { JobCard } from '@/components/jobs/JobCard';
import { PostJobModal } from '@/components/jobs/PostJobModal';
import { useAuth } from '@/contexts/AuthContext';
import { Project, projectApi, userApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { User, MapPin, Phone, Mail, Briefcase, Edit2, Loader2, Plus } from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const { user, login, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [myProjects, setMyProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | undefined>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phonenumber: '',
    address: '',
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phonenumber: user.phonenumber || '',
        address: user.address || '',
      });
      fetchMyProjects();
    }
  }, [user]);

  const fetchMyProjects = async () => {
    if (!user) return;
    try {
      const projects = await projectApi.getAll();
      setMyProjects(projects.filter((p) => p.authorId === user.id));
    } catch (error) {
      console.error('Loyihalarni yuklashda xatolik:', error);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const updatedUser = await userApi.update(user.id, formData);
      login(updatedUser);
      setIsEditing(false);
      toast({ title: 'Muvaffaqiyat', description: 'Profil muvaffaqiyatli yangilandi' });
    } catch (error) {
      toast({ title: 'Xatolik', description: 'Profilni yangilashda xatolik', variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const isClient = user.role === 'Client';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Profile Header */}
          <Card className="mb-8 shadow-card border-border/50 overflow-hidden">
            <div className="h-24 gradient-primary" />
            <CardContent className="relative pt-0">
              <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-12">
                <div className="w-24 h-24 rounded-2xl bg-card border-4 border-background flex items-center justify-center shadow-lg">
                  <User className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="font-display text-2xl font-bold text-foreground">
                      {user.name}
                    </h1>
                    <Badge className={isClient ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}>
                      {isClient ? 'Mijoz' : 'Frilanser'}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </span>
                    {user.address && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {user.address}
                      </span>
                    )}
                  </div>
                </div>
                <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                  <Edit2 className="w-4 h-4 mr-2" />
                  Profilni Tahrirlash
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Edit Form */}
          {isEditing && (
            <Card className="mb-8 shadow-card border-border/50 animate-slide-down">
              <CardHeader>
                <CardTitle>Profilni Tahrirlash</CardTitle>
                <CardDescription>Shaxsiy ma'lumotlaringizni yangilang</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">To'liq Ism</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon Raqam</Label>
                    <Input
                      id="phone"
                      value={formData.phonenumber}
                      onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Shahar</Label>
                    <Input
                      id="city"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Bekor qilish
                  </Button>
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Saqlash
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Client's Posted Jobs */}
          {isClient && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    Mening Ishlarim
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {myProjects.length} ta ish joylangan
                  </p>
                </div>
                <Button onClick={() => { setEditProject(undefined); setIsModalOpen(true); }}>
                  <Plus className="w-4 h-4 mr-2" />
                  Yangi Ish Joylash
                </Button>
              </div>

              {myProjects.length === 0 ? (
                <Card className="shadow-card border-border/50">
                  <CardContent className="py-12 text-center">
                    <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Hali ish joylanmagan
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Iste'dod topish uchun birinchi ishingizni joylashtiring
                    </p>
                    <Button onClick={() => setIsModalOpen(true)}>
                      Birinchi Ishni Joylash
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {myProjects.map((project) => (
                    <JobCard
                      key={project.id}
                      project={project}
                      isOwner
                      onEdit={() => { setEditProject(project); setIsModalOpen(true); }}
                      onDelete={async () => {
                        try {
                          await projectApi.delete(project.id);
                          toast({ title: 'Muvaffaqiyat', description: 'Ish o\'chirildi' });
                          fetchMyProjects();
                        } catch (error) {
                          toast({ title: 'Xatolik', description: 'O\'chirishda xatolik', variant: 'destructive' });
                        }
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Freelancer's Info */}
          {!isClient && (
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Frilanser Profili
                </CardTitle>
                <CardDescription>
                  Mijozlarga ko'rinadigan professional profilingiz
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Joylashuv</h4>
                    <p className="text-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {user.address || "Ko'rsatilmagan"}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Aloqa</h4>
                    <p className="text-foreground flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" />
                      {user.phonenumber || "Ko'rsatilmagan"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <PostJobModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSuccess={fetchMyProjects}
        editProject={editProject}
      />

      <Footer />
    </div>
  );
};

export default Profile;

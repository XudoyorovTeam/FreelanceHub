import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Project, User, projectApi, userApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { 
  ArrowLeft, 
  DollarSign, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Briefcase, 
  Loader2,
  User as UserIcon
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [project, setProject] = useState<Project | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const projectData = await projectApi.getById(id);
        setProject(projectData);
        
        if (projectData.authorId) {
          try {
            const authorData = await userApi.getById(projectData.authorId);
            setAuthor(authorData);
          } catch {
            // Author might not exist
          }
        }
      } catch (error) {
        toast({ title: 'Xatolik', description: 'Loyihani yuklashda xatolik', variant: 'destructive' });
        navigate('/jobs');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id, navigate, toast]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Development': 'bg-blue-100 text-blue-700',
      'Design': 'bg-purple-100 text-purple-700',
      'Marketing': 'bg-orange-100 text-orange-700',
      'Writing': 'bg-pink-100 text-pink-700',
      'Finance': 'bg-green-100 text-green-700',
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes('open') || status.toLowerCase().includes('active')) {
      return 'bg-emerald-100 text-emerald-700';
    }
    return 'bg-slate-100 text-slate-600';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Button */}
          <Link to="/jobs" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Ishlarga qaytish
          </Link>

          {/* Project Header */}
          <Card className="mb-6 shadow-card border-border/50">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className={getCategoryColor(project.category)}>
                      {project.category}
                    </Badge>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-2xl md:text-3xl mb-2">
                    {project.title}
                  </CardTitle>
                  {project.createdAt && !isNaN(new Date(project.createdAt).getTime()) && (
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Clock className="w-4 h-4" />
                      {formatDistanceToNow(new Date(project.createdAt), { addSuffix: true })} joylangan
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                  <DollarSign className="w-6 h-6" />
                  {project.budget}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-foreground mb-3">Tavsif</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {project.description}
              </p>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="mb-6 shadow-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                Aloqa Ma'lumotlari
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">
                  {project.phonenumber || "Ko'rsatilmagan"}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Author Info */}
          {author && (
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Mijoz Haqida
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
                    <UserIcon className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-lg">{author.name}</h4>
                    <div className="flex flex-col gap-2 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {author.email}
                      </div>
                      {author.address && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {author.address}
                        </div>
                      )}
                      {author.phonenumber && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {author.phonenumber}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Apply Button */}
          <div className="mt-8 text-center">
            <Button size="lg" className="px-12">
              Ariza Topshirish
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobDetail;

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { JobCard } from '@/components/jobs/JobCard';
import { JobSearch } from '@/components/jobs/JobSearch';
import { PostJobModal } from '@/components/jobs/PostJobModal';
import { Button } from '@/components/ui/button';
import { Project, User, projectApi, userApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Plus, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Jobs = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | undefined>();
  const [deleteProject, setDeleteProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fetchData = async () => {
    try {
      const [projectsData, usersData] = await Promise.all([
        projectApi.getAll(),
        userApi.getAll(),
      ]);
      setProjects(projectsData);
      setFilteredProjects(projectsData);
      setUsers(usersData);
    } catch (error) {
      console.error('Ma\'lumotlarni yuklashda xatolik:', error);
      toast({ title: 'Xatolik', description: 'Ishlarni yuklashda xatolik', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let result = projects;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    setFilteredProjects(result);
  }, [searchQuery, selectedCategory, projects]);

  const getAuthor = (authorId: string) => users.find((u) => u.id === authorId);

  const categories = [...new Set(projects.map((p) => p.category))];

  const handleEdit = (project: Project) => {
    setEditProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteProject) return;
    try {
      await projectApi.delete(deleteProject.id);
      toast({ title: 'Muvaffaqiyat', description: 'Ish muvaffaqiyatli o\'chirildi' });
      fetchData();
    } catch (error) {
      toast({ title: 'Xatolik', description: 'Ishni o\'chirishda xatolik', variant: 'destructive' });
    } finally {
      setDeleteProject(null);
    }
  };

  const isClient = user?.role === 'Client';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Ishlarni Ko'rish
              </h1>
              <p className="text-muted-foreground">
                {filteredProjects.length} ta imkoniyat mavjud
              </p>
            </div>

            {isClient && (
              <Button onClick={() => { setEditProject(undefined); setIsModalOpen(true); }} size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Ish Joylash
              </Button>
            )}
          </div>

          {/* Search */}
          <div className="mb-8">
            <JobSearch
              onSearch={setSearchQuery}
              onCategoryChange={setSelectedCategory}
              categories={categories}
            />
          </div>

          {/* Jobs Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Ish topilmadi
              </h3>
              <p className="text-muted-foreground mb-6">
                Qidiruv yoki filtrlarni o'zgartirib ko'ring
              </p>
              {isClient && (
                <Button onClick={() => setIsModalOpen(true)}>
                  Birinchi Ishni Joylash
                </Button>
              )}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <JobCard
                  key={project.id}
                  project={project}
                  author={getAuthor(project.authorId)}
                  isOwner={user?.id === project.authorId}
                  onEdit={() => handleEdit(project)}
                  onDelete={() => setDeleteProject(project)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <PostJobModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSuccess={fetchData}
        editProject={editProject}
      />

      <AlertDialog open={!!deleteProject} onOpenChange={() => setDeleteProject(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Ishni O'chirish</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteProject?.title}" ni o'chirishni xohlaysizmi? Bu amalni qaytarib bo'lmaydi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              O'chirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Footer />
    </div>
  );
};

export default Jobs;

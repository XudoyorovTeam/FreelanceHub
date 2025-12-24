import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Project, projectApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface PostJobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  editProject?: Project;
}

const categories = ['Development', 'Design', 'Marketing', 'Writing', 'Finance', 'Boshqa'];

export const PostJobModal = ({ open, onOpenChange, onSuccess, editProject }: PostJobModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    category: '',
    status: 'Open',
    phonenumber: '',
  });

  useEffect(() => {
    if (editProject) {
      setFormData({
        title: editProject.title || '',
        description: editProject.description || '',
        budget: editProject.budget || '',
        category: editProject.category || '',
        status: editProject.status || 'Open',
        phonenumber: editProject.phonenumber || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        budget: '',
        category: '',
        status: 'Open',
        phonenumber: '',
      });
    }
  }, [editProject, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsLoading(true);
    try {
      if (editProject) {
        await projectApi.update(editProject.id, formData);
        toast({ title: 'Muvaffaqiyat', description: 'Ish muvaffaqiyatli yangilandi!' });
      } else {
        await projectApi.create({
          ...formData,
          authorId: user.id,
        });
        toast({ title: 'Muvaffaqiyat', description: 'Ish muvaffaqiyatli joylandi!' });
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      toast({ title: 'Xatolik', description: 'Ishni saqlashda xatolik. Qayta urinib ko\'ring.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {editProject ? 'Ishni Tahrirlash' : 'Yangi Ish Joylash'}
          </DialogTitle>
          <DialogDescription>
            {editProject ? 'Ish e\'loni ma\'lumotlarini yangilang.' : 'Yangi ish e\'loni uchun ma\'lumotlarni kiriting.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Ish Nomi</Label>
            <Input
              id="title"
              placeholder="masalan, Full Stack Dasturchi kerak"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Tavsif</Label>
            <Textarea
              id="description"
              placeholder="Ish talablari, kerakli ko'nikmalar va loyiha tafsilotlarini yozing..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Byudjet</Label>
              <Input
                id="budget"
                placeholder="masalan, $500-$1000"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Kategoriya</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tanlang" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phonenumber">Telefon Raqam</Label>
            <Input
              id="phonenumber"
              type="tel"
              placeholder="+998 90 123 45 67"
              value={formData.phonenumber}
              onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
              Bekor qilish
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {editProject ? 'Yangilash' : 'Joylash'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

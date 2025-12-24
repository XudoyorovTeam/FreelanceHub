import { Link } from 'react-router-dom';
import { Project, User } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { DollarSign, MapPin, Clock, Edit2, Trash2, Phone } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  project: Project;
  author?: User;
  isOwner?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const JobCard = ({ project, author, isOwner, onEdit, onDelete }: JobCardProps) => {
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

  return (
    <Card className="group h-full flex flex-col shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 bg-card border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <Link to={`/jobs/${project.id}`}>
              <h3 className="font-display font-semibold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors cursor-pointer">
                {project.title}
              </h3>
            </Link>
            {author && (
              <p className="text-sm text-muted-foreground mt-1">
                {author.name} tomonidan
              </p>
            )}
          </div>
          <Badge className={`shrink-0 ${getStatusColor(project.status)}`}>
            {project.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className={getCategoryColor(project.category)}>
            {project.category}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-border/50 flex flex-col gap-3">
        <div className="flex items-center justify-between w-full text-sm">
          <div className="flex items-center gap-1 text-primary font-semibold">
            <DollarSign className="w-4 h-4" />
            {project.budget}
          </div>
          {project.createdAt && !isNaN(new Date(project.createdAt).getTime()) && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              {formatDistanceToNow(new Date(project.createdAt), { addSuffix: true })}
            </div>
          )}
        </div>

        {project.phonenumber && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground w-full">
            <Phone className="w-4 h-4" />
            {project.phonenumber}
          </div>
        )}

        <div className="flex gap-2 w-full">
          <Link to={`/jobs/${project.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              Batafsil
            </Button>
          </Link>
          {isOwner && (
            <>
              <Button variant="outline" size="sm" onClick={onEdit}>
                <Edit2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={onDelete}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

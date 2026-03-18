import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock } from 'lucide-react';
import type { Post } from '@/data/posts';

interface BlogCardProps {
  post: Post;
}

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <Card className="group overflow-hidden hover-lift">
      <Link to={`/blog/${post.slug}`}>
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="p-5">
        <div className="mb-3 flex items-center gap-3">
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>
        </div>
        <Link to={`/blog/${post.slug}`}>
          <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors hover:text-accent line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogCard;

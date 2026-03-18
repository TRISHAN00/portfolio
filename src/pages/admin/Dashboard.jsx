import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Package, FileText, Eye, TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, href, color }) => (
  <Link 
    to={href}
    className="p-6 bg-card rounded-xl border border-border hover:border-accent/50 transition-colors group"
  >
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  </Link>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    posts: 0,
    publishedPosts: 0,
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      // Fetch counts and recent items in parallel
      const [productsRes, postsRes, recentProductsRes, recentPostsRes] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('id, published', { count: 'exact' }),
        supabase.from('products').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('blog_posts').select('*').order('created_at', { ascending: false }).limit(5),
      ]);

      const publishedCount = postsRes.data?.filter(p => p.published).length || 0;

      setStats({
        products: productsRes.count || 0,
        posts: postsRes.count || 0,
        publishedPosts: publishedCount,
      });

      setRecentProducts(recentProductsRes.data || []);
      setRecentPosts(recentPostsRes.data || []);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back!</h2>
        <p className="text-muted-foreground">Here's an overview of your website content.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          icon={Package} 
          label="Total Products" 
          value={stats.products}
          href="/admin/products"
          color="bg-blue-500/10 text-blue-500"
        />
        <StatCard 
          icon={FileText} 
          label="Total Posts" 
          value={stats.posts}
          href="/admin/posts"
          color="bg-purple-500/10 text-purple-500"
        />
        <StatCard 
          icon={Eye} 
          label="Published Posts" 
          value={stats.publishedPosts}
          href="/admin/posts"
          color="bg-green-500/10 text-green-500"
        />
        <StatCard 
          icon={TrendingUp} 
          label="Draft Posts" 
          value={stats.posts - stats.publishedPosts}
          href="/admin/posts"
          color="bg-orange-500/10 text-orange-500"
        />
      </div>

      {/* Recent Items */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Products */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Products</h3>
            <Link to="/admin/products" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </div>
          {recentProducts.length === 0 ? (
            <p className="text-muted-foreground text-sm">No products yet.</p>
          ) : (
            <div className="space-y-3">
              {recentProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                    {product.image ? (
                      <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{product.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {product.price === 0 ? 'Free' : `$${product.price}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Posts */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Posts</h3>
            <Link to="/admin/posts" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </div>
          {recentPosts.length === 0 ? (
            <p className="text-muted-foreground text-sm">No posts yet.</p>
          ) : (
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{post.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {post.published ? (
                        <span className="text-green-500">Published</span>
                      ) : (
                        <span className="text-orange-500">Draft</span>
                      )}
                      {' • '}{post.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

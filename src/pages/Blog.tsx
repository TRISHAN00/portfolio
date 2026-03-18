import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import BlogCard from '@/components/BlogCard';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { posts, getCategories } from '@/data/posts';
import { ArrowLeft } from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const categories = getCategories();

  const filteredPosts =
    selectedCategory === 'all'
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Header />
      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="animate-fade-up">
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Blog
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Insights, tutorials, and thoughts on web development, design, and
              building great digital products.
            </p>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="container mx-auto px-4 pb-8">
          <Tabs
            defaultValue="all"
            onValueChange={setSelectedCategory}
            className="animate-fade-up animation-delay-100"
          >
            <TabsList>
              <TabsTrigger value="all">All Posts</TabsTrigger>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </section>

        {/* Posts Grid */}
        <section className="container mx-auto px-4 pb-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <div
                key={post.id}
                className="animate-fade-up"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>
          {filteredPosts.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No posts found.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default Blog;

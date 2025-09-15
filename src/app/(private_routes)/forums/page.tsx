"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PlusCircle,
  MessageCircle,
  ThumbsUp,
  Eye,
  Search,
  TrendingUp,
  Clock,
  Pin,
  Lock,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getForumPosts,
  getForumStats,
  toggleForumPostLike,
} from "@/actions/forum";
import { useAuth } from "@/components/global/AuthContext";

interface ForumPost {
  _id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  isSticky: boolean;
  isLocked: boolean;
  views: number;
  likes: Array<{ user: string }>;
  likeCount: number;
  replyCount: number;
  author: {
    _id: string;
    name: string;
    email: string;
    profile: Record<string, unknown>;
  };
  createdAt: string;
  updatedAt: string;
  lastActivity: string;
}

interface ForumStats {
  totalPosts: number;
  totalReplies: number;
  totalUsers: number;
  categories: Array<{ _id: string; count: number }>;
}

// Forum Post List Component
interface ForumPostListProps {
  posts: ForumPost[];
  loading: boolean;
  onLike: (postId: string) => void;
  currentUserId?: string;
}

function ForumPostList({
  posts,
  loading,
  onLike,
  currentUserId,
}: ForumPostListProps) {
  const router = useRouter();

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-2/3 mb-4" />
              <div className="flex justify-between items-center">
                <div className="flex space-x-4">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-8 w-20" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <MessageCircle className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No posts found
          </h3>
          <p className="text-gray-600 mb-4">
            Be the first to start a discussion!
          </p>
          <Link href="/forums/new" className={buttonVariants()}>
            Create Post
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Card key={post._id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {post.isSticky && (
                    <Badge
                      variant="secondary"
                      className="bg-yellow-100 text-yellow-800"
                    >
                      <Pin className="w-3 h-3 mr-1" />
                      Pinned
                    </Badge>
                  )}
                  {post.isLocked && (
                    <Badge
                      variant="secondary"
                      className="bg-red-100 text-red-800"
                    >
                      <Lock className="w-3 h-3 mr-1" />
                      Locked
                    </Badge>
                  )}
                  <Badge variant="outline">{post.category}</Badge>
                </div>
                <CardTitle
                  className="text-lg hover:text-[#24285c] cursor-pointer transition-colors"
                  onClick={() => router.push(`/forums/${post._id}`)}
                >
                  {post.title}
                </CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-2">
                <span>By {post.author.name}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(post.lastActivity).toLocaleDateString()}
                </span>
              </div>
            </div>

            <p className="text-gray-700 mb-4 line-clamp-2">
              {post.content.length > 150
                ? `${post.content.substring(0, 150)}...`
                : post.content}
            </p>

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {post.tags.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{post.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}

            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  {post.replyCount}
                </span>
                <span className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {post.views}
                </span>
                <button
                  onClick={() => onLike(post._id)}
                  className="flex items-center hover:text-[#24285c] transition-colors"
                  disabled={!currentUserId}
                >
                  <ThumbsUp
                    className={`h-4 w-4 mr-1 ${
                      post.likes.some(
                        (like: { user: string }) => like.user === currentUserId
                      )
                        ? "fill-current text-[#24285c]"
                        : ""
                    }`}
                  />
                  {post.likeCount}
                </button>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push(`/forums/${post._id}`)}
                className="hover:bg-[#24285c] hover:text-white"
              >
                Read More
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function ForumPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "mostReplied">(
    "recent"
  );
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [stats, setStats] = useState<ForumStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<{
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null>(null);

  const { user } = useAuth();

  // Fetch forum posts
  const fetchPosts = useCallback(
    async (
      page: number = 1,
      category?: string,
      search?: string,
      sort?: typeof sortBy
    ) => {
      setLoading(true);
      try {
        const result = await getForumPosts(
          page,
          10,
          category === "all" ? undefined : category,
          search,
          sort || sortBy
        );

        // Ensure replyCount is correctly updated in the fetched posts
        if (result.success && result.posts) {
          setPosts(
            result.posts.map((post) => ({
              ...post,
              replyCount: post.replyCount || 0, // Default to 0 if undefined
            }))
          );
          setPagination(result.pagination);
        } else {
          toast.error(result.error || "Failed to fetch posts");
        }
      } catch (error) {
        console.error("Error fetching posts:", error);
        toast.error("An error occurred while fetching posts");
      } finally {
        setLoading(false);
      }
    },
    [sortBy]
  );

  // Fetch forum statistics
  const fetchStats = useCallback(async () => {
    try {
      const result = await getForumStats();
      if (result.success && result.stats) {
        setStats(result.stats);
      }
    } catch (error) {
      console.error("Failed to fetch forum stats:", error);
    }
  }, []);

  // Handle search with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPosts(1, activeCategory, searchQuery, sortBy);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery, activeCategory, sortBy, fetchPosts]);

  // Initial load
  useEffect(() => {
    fetchPosts();
    fetchStats();
  }, [fetchPosts, fetchStats]);

  // Handle like toggle
  const handleLike = async (postId: string) => {
    if (!user) {
      toast.error("Please login to like posts");
      return;
    }

    try {
      const result = await toggleForumPostLike(postId);
      if (result.success) {
        // Update the post in the local state
        setPosts(
          posts.map((post) =>
            post._id === postId
              ? { ...post, likeCount: result.likeCount, likes: [] }
              : post
          )
        );
      } else {
        toast.error(result.error || "Failed to toggle like");
      }
    } catch (error) {
      console.error("Error toggling like:", error);
      toast.error("An error occurred");
    }
  };

  return (
    <div className="container mx-auto p-6 mt-28">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Community Forum</h1>
          <p className="text-gray-600 mt-2">
            Connect, discuss, and share knowledge with your peers
          </p>
        </div>
        <Button asChild className="bg-primaryColor">
          <Link
            href="/forums/new"
            className={`text-white hover:text-white hover:bg-[#1e2147]`}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> New Post
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Posts</p>
                  <p className="text-2xl font-bold text-[#24285c]">
                    {stats.totalPosts}
                  </p>
                </div>
                <MessageCircle className="h-8 w-8 text-[#24285c]" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Replies</p>
                  <p className="text-2xl font-bold text-[#24285c]">
                    {stats.totalReplies}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-[#24285c]" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-[#24285c]">
                    {stats.totalUsers}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-[#24285c]" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Categories</p>
                  <p className="text-2xl font-bold text-[#24285c]">
                    {stats.categories.length}
                  </p>
                </div>
                <Pin className="h-8 w-8 text-[#24285c]" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search forums..."
            className="pl-10 w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#24285c]"
          title="Sort posts by"
        >
          <option value="recent">Most Recent</option>
          <option value="popular">Most Popular</option>
          <option value="mostReplied">Most Replied</option>
        </select>
      </div>

      {/* Category Tabs */}
      <Tabs
        value={activeCategory}
        onValueChange={setActiveCategory}
        className="w-full mb-6"
      >
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All Topics</TabsTrigger>
          <TabsTrigger value="Career">Career</TabsTrigger>
          <TabsTrigger value="Academic">Academic</TabsTrigger>
          <TabsTrigger value="Social">Social</TabsTrigger>
          <TabsTrigger value="General">General</TabsTrigger>
        </TabsList>

        <TabsContent value={activeCategory} className="mt-6">
          <ForumPostList
            posts={posts}
            loading={loading}
            onLike={handleLike}
            currentUserId={user?._id}
          />
        </TabsContent>
      </Tabs>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <Button
            variant="outline"
            disabled={!pagination.hasPrev}
            onClick={() => {
              const newPage = currentPage - 1;
              setCurrentPage(newPage);
              fetchPosts(newPage, activeCategory, searchQuery, sortBy);
            }}
          >
            Previous
          </Button>
          <span className="px-4 py-2 text-sm text-gray-600">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={!pagination.hasNext}
            onClick={() => {
              const newPage = currentPage + 1;
              setCurrentPage(newPage);
              fetchPosts(newPage, activeCategory, searchQuery, sortBy);
            }}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

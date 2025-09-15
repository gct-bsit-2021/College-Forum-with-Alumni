"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  MessageCircle,
  ThumbsUp,
  Eye,
  Clock,
  Pin,
  Lock,
  Reply,
  Send,
} from "lucide-react";
import Link from "next/link";
import {
  getForumPost,
  createForumReply,
  toggleForumPostLike,
  toggleForumReplyLike,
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

interface ForumReply {
  _id: string;
  content: string;
  author: {
    _id: string;
    name: string;
    email: string;
    profile: Record<string, unknown>;
  };
  likes: Array<{ user: string }>;
  likeCount: number;
  parentReply?: string;
  createdAt: string;
  updatedAt: string;
}

export default function ForumPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [post, setPost] = useState<ForumPost | null>(null);
  const [replies, setReplies] = useState<ForumReply[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyContent, setReplyContent] = useState("");
  const [submittingReply, setSubmittingReply] = useState(false);

  const fetchPost = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getForumPost(id as string);

      if (result.success && result.post) {
        setPost(result.post);
        setReplies(result.replies || []);
      } else {
        toast.error(result.error || "Failed to fetch post");
        router.push("/forums");
      }
    } catch (error) {
      console.error("Error fetching post:", error);
      toast.error("Failed to load post");
      router.push("/forums");
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id, fetchPost]);

  const handleLikePost = async () => {
    if (!user || !post) {
      toast.error("Please login to like posts");
      return;
    }

    try {
      const result = await toggleForumPostLike(post._id);
      if (result.success) {
        setPost((prev) =>
          prev
            ? {
                ...prev,
                likeCount: result.likeCount,
                likes: [],
              }
            : null
        );
      } else {
        toast.error(result.error || "Failed to toggle like");
      }
    } catch (error) {
      console.error("Error toggling post like:", error);
      toast.error("An error occurred");
    }
  };

  const handleLikeReply = async (replyId: string) => {
    if (!user) {
      toast.error("Please login to like replies");
      return;
    }

    try {
      const result = await toggleForumReplyLike(replyId);
      if (result.success) {
        setReplies(
          replies.map((reply) =>
            reply._id === replyId
              ? { ...reply, likeCount: result.likeCount, likes: [] }
              : reply
          )
        );
      } else {
        toast.error(result.error || "Failed to toggle like");
      }
    } catch (error) {
      console.error("Error toggling reply like:", error);
      toast.error("An error occurred");
    }
  };

  const handleSubmitReply = async () => {
    if (!user) {
      toast.error("Please login to reply");
      return;
    }

    if (!replyContent.trim()) {
      toast.error("Please enter a reply");
      return;
    }

    setSubmittingReply(true);
    try {
      const result = await createForumReply({
        postId: id as string,
        content: replyContent.trim(),
      });

      if (result.success && result.reply) {
        setReplies([...replies, result.reply]);
        setReplyContent("");
        if (post) {
          setPost({ ...post, replyCount: post.replyCount + 1 });
        }
        toast.success("Reply posted successfully!");
      } else {
        toast.error(result.error || "Failed to post reply");
      }
    } catch (error) {
      console.error("Error posting reply:", error);
      toast.error("An error occurred while posting reply");
    } finally {
      setSubmittingReply(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 mt-28">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-8 w-32 mb-6" />
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-32 w-full mb-4" />
              <div className="flex justify-between">
                <div className="flex space-x-4">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-8 w-20" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto p-6 mt-28">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Post not found</h2>
          <Link href="/forums" className="text-[#24285c] hover:underline">
            Back to Forums
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 mt-28">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/forums">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Forums
            </Button>
          </Link>
        </div>

        {/* Main Post */}
        <Card className="mb-6">
          <CardHeader>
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
                <Badge variant="secondary" className="bg-red-100 text-red-800">
                  <Lock className="w-3 h-3 mr-1" />
                  Locked
                </Badge>
              )}
              <Badge variant="outline">{post.category}</Badge>
            </div>
            <CardTitle className="text-2xl">{post.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>By {post.author.name}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none mb-4">
              <p className="whitespace-pre-wrap">{post.content}</p>
            </div>

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  {post.replyCount}{" "}
                  {post.replyCount === 1 ? "Reply" : "Replies"}
                </span>
                <span className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {post.views} Views
                </span>
                <button
                  onClick={handleLikePost}
                  className="flex items-center hover:text-[#24285c] transition-colors"
                  disabled={!user}
                >
                  <ThumbsUp
                    className={`h-4 w-4 mr-1 ${
                      post.likes.some(
                        (like: { user: string }) => like.user === user?._id
                      )
                        ? "fill-current text-[#24285c]"
                        : ""
                    }`}
                  />
                  {post.likeCount}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reply Form */}
        {user && !post.isLocked && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Reply className="h-5 w-5 mr-2" />
                Write a Reply
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="Write your reply here..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="min-h-[100px]"
                  maxLength={1000}
                />
                <div className="flex justify-between items-center">
                  <div className="text-xs text-gray-500">
                    {replyContent.length}/1000 characters
                  </div>
                  <Button
                    onClick={handleSubmitReply}
                    disabled={submittingReply || !replyContent.trim()}
                    className="bg-[#24285c] hover:bg-[#1e2147]"
                  >
                    {submittingReply ? (
                      "Posting..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Post Reply
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!user && (
          <Card className="mb-6">
            <CardContent className="text-center py-6">
              <p className="text-gray-600 mb-2">
                Please log in to reply to this post.
              </p>
              <Link href="/login" className="text-[#24285c] hover:underline">
                Login here
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Replies */}
        {replies.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              {replies.length} {replies.length === 1 ? "Reply" : "Replies"}
            </h2>
            {replies.map((reply) => (
              <Card key={reply._id}>
                <CardContent className="pt-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="font-medium">{reply.author.name}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(reply.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="prose max-w-none mb-3">
                    <p className="whitespace-pre-wrap">{reply.content}</p>
                  </div>

                  <div className="flex items-center">
                    <button
                      onClick={() => handleLikeReply(reply._id)}
                      className="flex items-center text-sm text-gray-600 hover:text-[#24285c] transition-colors"
                      disabled={!user}
                    >
                      <ThumbsUp
                        className={`h-4 w-4 mr-1 ${
                          reply.likes.some(
                            (like: { user: string }) => like.user === user?._id
                          )
                            ? "fill-current text-[#24285c]"
                            : ""
                        }`}
                      />
                      {reply.likeCount}
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {replies.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <MessageCircle className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No replies yet
              </h3>
              <p className="text-gray-600">
                Be the first to reply to this post!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

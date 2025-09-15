"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { X, Plus, Send } from "lucide-react";
import { createForumPost } from "@/actions/forum";
import { useAuth } from "@/components/global/AuthContext";

// Form validation schema
const forumPostSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title must be less than 200 characters"),
  content: z
    .string()
    .min(20, "Content must be at least 20 characters")
    .max(5000, "Content must be less than 5000 characters"),
  category: z.string().min(1, "Please select a category"),
});

type ForumPostFormData = z.infer<typeof forumPostSchema>;

// Available categories
const CATEGORIES = [
  {
    value: "Career",
    label: "Career Advice",
    description: "Job search, career development, workplace tips",
  },
  {
    value: "Academic",
    label: "Academic Support",
    description: "Study tips, course discussions, academic resources",
  },
  {
    value: "Social",
    label: "Social & Networking",
    description: "Events, meetups, social connections",
  },
  {
    value: "General",
    label: "General Discussion",
    description: "Everything else, general conversations",
  },
];

// Suggested tags for each category
const SUGGESTED_TAGS: Record<string, string[]> = {
  Career: [
    "job-search",
    "interview-tips",
    "resume",
    "career-change",
    "networking",
    "salary",
    "workplace",
  ],
  Academic: [
    "study-tips",
    "exams",
    "research",
    "courses",
    "assignments",
    "academic-writing",
    "scholarships",
  ],
  Social: [
    "events",
    "meetups",
    "clubs",
    "sports",
    "volunteering",
    "community",
    "friendships",
  ],
  General: [
    "advice",
    "discussion",
    "question",
    "announcement",
    "help",
    "feedback",
    "random",
  ],
};

export default function ForumForm() {
  const router = useRouter();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const form = useForm<ForumPostFormData>({
    resolver: zodResolver(forumPostSchema),
    defaultValues: {
      title: "",
      content: "",
      category: "",
    },
  });

  // Handle tag management
  const addTag = (tag: string) => {
    const trimmedTag = tag.trim().toLowerCase();
    if (trimmedTag && !tags.includes(trimmedTag) && tags.length < 10) {
      setTags([...tags, trimmedTag]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    } else if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  // Handle form submission
  const onSubmit = async (data: ForumPostFormData) => {
    if (!user) {
      toast.error("Please login to create a post");
      router.push("/login");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createForumPost({
        title: data.title,
        content: data.content,
        category: data.category,
        tags: tags,
      });

      if (result.success) {
        toast.success("Post created successfully!");
        // Use postId if available, otherwise redirect to forums list
        const redirectPath = result.postId
          ? `/forums/${result.postId}`
          : "/forums";
        router.push(redirectPath);
      } else {
        toast.error(result.error || "Failed to create post");
      }
    } catch (error) {
      console.error("Error creating post:", error);
      toast.error("An error occurred while creating the post");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check if user is authenticated
  if (!user) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="text-center py-12">
          <h2 className="text-xl font-semibold mb-4">
            Authentication Required
          </h2>
          <p className="text-gray-600 mb-4">
            Please log in to create a forum post.
          </p>
          <Button
            onClick={() => router.push("/login")}
            className="bg-[#24285c] hover:bg-[#1e2147]"
          >
            Login
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Create New Forum Post</CardTitle>
        <p className="text-gray-600">
          Share your thoughts, ask questions, or start a discussion with the
          community.
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Title Field */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter a descriptive title for your post..."
                      {...field}
                      maxLength={200}
                    />
                  </FormControl>
                  <div className="flex justify-between text-xs text-gray-500">
                    <FormMessage />
                    <span>{field.value.length}/200</span>
                  </div>
                </FormItem>
              )}
            />

            {/* Category Field */}
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedCategory(value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category for your post" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CATEGORIES.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          <div>
                            <div className="font-medium">{category.label}</div>
                            <div className="text-xs text-gray-500">
                              {category.description}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Content Field */}
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write your post content here..."
                      className="min-h-[200px]"
                      {...field}
                      maxLength={5000}
                    />
                  </FormControl>
                  <div className="flex justify-between text-xs text-gray-500">
                    <FormMessage />
                    <span>{field.value.length}/5000</span>
                  </div>
                </FormItem>
              )}
            />

            {/* Tags Section */}
            <div className="space-y-3">
              <Label>Tags (Optional)</Label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1 min-h-[40px] p-2 border rounded-md">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-red-500"
                        title={`Remove ${tag} tag`}
                        aria-label={`Remove ${tag} tag`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                  <Input
                    placeholder={
                      tags.length === 0
                        ? "Add tags (press Enter or comma to add)"
                        : ""
                    }
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagInputKeyDown}
                    className="border-0 focus-visible:ring-0 flex-1 min-w-[120px] h-auto p-0"
                    disabled={tags.length >= 10}
                  />
                </div>
                <div className="text-xs text-gray-500">
                  {tags.length}/10 tags • Press Enter or comma to add a tag
                </div>
              </div>

              {/* Suggested Tags */}
              {selectedCategory && SUGGESTED_TAGS[selectedCategory] && (
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600">
                    Suggested tags for {selectedCategory}:
                  </Label>
                  <div className="flex flex-wrap gap-1">
                    {SUGGESTED_TAGS[selectedCategory]
                      .filter((suggestedTag) => !tags.includes(suggestedTag))
                      .slice(0, 8)
                      .map((suggestedTag) => (
                        <button
                          key={suggestedTag}
                          type="button"
                          onClick={() => addTag(suggestedTag)}
                          className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                          disabled={tags.length >= 10}
                        >
                          <Plus className="h-3 w-3 inline mr-1" />
                          {suggestedTag}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-between items-center pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#24285c] hover:bg-[#1e2147]"
              >
                {isSubmitting ? (
                  "Creating Post..."
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Create Post
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

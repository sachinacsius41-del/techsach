import mongoose from "mongoose";
import Blog from "../models/Blog.js";

const createSlug = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const uniqueSlug = async (title, excludeId = null) => {
  const baseSlug = createSlug(title) || "blog-post";
  let slug = baseSlug;
  let count = 1;

  while (
    await Blog.exists({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    })
  ) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

// PUBLIC: Get published blogs
export const getPublicBlogs = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 9));
    const search = String(req.query.search || "").trim();
    const category = String(req.query.category || "").trim();

    const filter = {
      published: true,
    };

    if (category && category.toLowerCase() !== "all") {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Blog.countDocuments(filter);

    const blogs = await Blog.find(filter)
      .select("-content")
      .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get public blogs error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch blog posts",
    });
  }
};

// PUBLIC: Get single published blog
export const getPublicBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
      published: true,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get public blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch blog post",
    });
  }
};

// ADMIN: Get all blogs
export const getAdminBlogs = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 100));
    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "all").toLowerCase();

    const filter = {};

    if (status === "published") filter.published = true;
    if (status === "draft") filter.published = false;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    const [blogs, total, published, drafts, featured] = await Promise.all([
      Blog.find(filter)
        .sort({ updatedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Blog.countDocuments(filter),
      Blog.countDocuments({ published: true }),
      Blog.countDocuments({ published: false }),
      Blog.countDocuments({ featured: true }),
    ]);

    res.status(200).json({
      success: true,
      blogs,
      stats: {
        total: await Blog.countDocuments(),
        published,
        drafts,
        featured,
      },
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get admin blogs error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch admin blogs",
    });
  }
};

// ADMIN: Get single blog by ID
export const getAdminBlogById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get admin blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch blog post",
    });
  }
};

// ADMIN: Create blog
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      coverImage,
      category,
      tags,
      author,
      published,
      featured,
      seoTitle,
      seoDescription,
    } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const slug = await uniqueSlug(title);

    const blog = await Blog.create({
      title: title.trim(),
      slug,
      excerpt: excerpt || "",
      content,
      coverImage: coverImage || "",
      category: category || "General",
      tags: Array.isArray(tags) ? tags : [],
      author: author || "Sachin",
      published: Boolean(published),
      featured: Boolean(featured),
      publishedAt: published ? new Date() : null,
      seoTitle: seoTitle || "",
      seoDescription: seoDescription || "",
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.error("Create blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create blog",
    });
  }
};

// ADMIN: Update blog
export const updateBlog = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    const {
      title,
      excerpt,
      content,
      coverImage,
      category,
      tags,
      author,
      published,
      featured,
      seoTitle,
      seoDescription,
    } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty",
        });
      }

      blog.title = title.trim();
      blog.slug = await uniqueSlug(title, blog._id);
    }

    if (excerpt !== undefined) blog.excerpt = excerpt;
    if (content !== undefined) blog.content = content;
    if (coverImage !== undefined) blog.coverImage = coverImage;
    if (category !== undefined) blog.category = category;
    if (tags !== undefined) {
      blog.tags = Array.isArray(tags) ? tags : [];
    }
    if (author !== undefined) blog.author = author;
    if (featured !== undefined) blog.featured = Boolean(featured);
    if (seoTitle !== undefined) blog.seoTitle = seoTitle;
    if (seoDescription !== undefined) {
      blog.seoDescription = seoDescription;
    }

    if (published !== undefined) {
      const wasPublished = blog.published;
      blog.published = Boolean(published);

      if (blog.published && !wasPublished) {
        blog.publishedAt = new Date();
      }

      if (!blog.published) {
        blog.publishedAt = null;
      }
    }

    await blog.save();

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Update blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update blog",
    });
  }
};

// ADMIN: Delete blog
export const deleteBlog = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete blog error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete blog",
    });
  }
};

import mongoose from "mongoose";
import Category from "../models/Category.js";
import Project from "../models/Project.js";

const clean = (value, max = 500) =>
  String(value ?? "").trim().slice(0, max);

function makeSlug(value) {
  return clean(value, 100)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function uniqueSlug(name, excludeId = null) {
  const base = makeSlug(name) || "category";
  let slug = base;
  let count = 1;

  while (
    await Category.exists({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    })
  ) {
    count += 1;
    slug = `${base}-${count}`;
  }

  return slug;
}


export const listCategories = async (req, res) => {
  try {
    const isAdmin = Boolean(
      req.admin || req.user?.role === "admin"
    );

    // Import existing project categories into Category collection.
    // This runs for the admin category page.
    if (isAdmin) {
      const projectCategories = await Project.distinct("category");

      for (const rawName of projectCategories) {
        const name = clean(rawName);

        if (!name) continue;

        const existingCategory = await Category.findOne({
          name: {
            $regex: `^${escapeRegex(name)}$`,
            $options: "i",
          },
        });

        if (existingCategory) continue;

        const baseSlug = makeSlug(name);
        let slug = baseSlug;
        let suffix = 2;

        // Avoid duplicate slug conflicts.
        while (await Category.exists({ slug })) {
          slug = `${baseSlug}-${suffix}`;
          suffix += 1;
        }

        await Category.create({
          name,
          slug,
          description: "",
          active: true,
          displayOrder: 0,
        });
      }
    }

    // Admin sees all categories.
    // Public users see active categories only.
    const filter = isAdmin ? {} : { active: true };

    const items = await Category.find(filter).sort({
      displayOrder: 1,
      name: 1,
    });

    const projectCounts = await Project.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const countMap = new Map(
      projectCounts.map((item) => [
        item._id,
        item.count,
      ])
    );

    const categories = items.map((category) => {
      const item = category.toObject();

      return {
        ...item,
        projectCount: countMap.get(item.name) || 0,
      };
    });

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
      items: categories,
    });
  } catch (error) {
    console.error("List categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch categories.",
    });
  }
};


// POST /api/categories
export async function createCategory(req, res) {
  try {
    const name = clean(req.body.name, 100);
    const description = clean(req.body.description, 500);

    const displayOrder =
      req.body.displayOrder === undefined
        ? 0
        : Number(req.body.displayOrder);

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    if (!Number.isFinite(displayOrder)) {
      return res.status(400).json({
        success: false,
        message: "Display order must be a valid number.",
      });
    }

    const existing = await Category.findOne({
      name: {
        $regex: `^${escapeRegex(name)}$`,
        $options: "i",
      },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "A category with this name already exists.",
      });
    }

    const item = await Category.create({
      name,
      slug: await uniqueSlug(name),
      description,
      displayOrder,
      active: req.body.active !== false,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully.",
      item,
    });
  } catch (error) {
    console.error("Create category error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A category with this name or slug already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create category.",
    });
  }
}

// PATCH /api/categories/:id
export async function updateCategory(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    const item = await Category.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const oldName = item.name;

    const name =
      req.body.name !== undefined
        ? clean(req.body.name, 100)
        : item.name;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    if (name.toLowerCase() !== oldName.toLowerCase()) {
      const duplicate = await Category.findOne({
        _id: { $ne: item._id },
        name: {
          $regex: `^${escapeRegex(name)}$`,
          $options: "i",
        },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "A category with this name already exists.",
        });
      }

      item.slug = await uniqueSlug(name, item._id);
      item.name = name;

      await Project.updateMany(
        { category: oldName },
        { $set: { category: name } }
      );
    }

    if (req.body.description !== undefined) {
      item.description = clean(req.body.description, 500);
    }

    if (req.body.displayOrder !== undefined) {
      const order = Number(req.body.displayOrder);

      if (!Number.isFinite(order)) {
        return res.status(400).json({
          success: false,
          message: "Display order must be a valid number.",
        });
      }

      item.displayOrder = order;
    }

    if (req.body.active !== undefined) {
      if (typeof req.body.active !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Active must be true or false.",
        });
      }

      item.active = req.body.active;
    }

    await item.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      item,
    });
  } catch (error) {
    console.error("Update category error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A category with this slug already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update category.",
    });
  }
}

// DELETE /api/categories/:id
export async function deleteCategory(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    const item = await Category.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const projectCount = await Project.countDocuments({
      category: item.name,
    });

    if (projectCount > 0) {
      return res.status(409).json({
        success: false,
        message: `This category is used by ${projectCount} project(s). Move those projects to another category before deleting it.`,
      });
    }

    await item.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    console.error("Delete category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete category.",
    });
  }
}

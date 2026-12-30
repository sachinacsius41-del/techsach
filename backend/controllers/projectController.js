
import mongoose from 'mongoose';
import Project from '../models/Project.js';

const clean = (value, max = 5000) =>
  String(value ?? '').trim().slice(0, max);

function makeSlug(value) {
  return clean(value, 160)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function validUrl(value) {
  if (!value) return true;

  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
}

function projectPayload(body) {
  const payload = {};

  if (body.title !== undefined) {
    payload.title = clean(body.title, 160);
  }

  if (body.category !== undefined) {
    payload.category = clean(body.category, 100);
  }

  if (body.description !== undefined) {
    payload.description = clean(body.description, 5000);
  }

  if (body.image !== undefined) {
    payload.image = clean(body.image, 2000);
  }

  if (body.projectUrl !== undefined) {
    payload.projectUrl = clean(body.projectUrl, 2000);
  }

  if (body.technologies !== undefined) {
    if (!Array.isArray(body.technologies)) {
      throw new Error('Technologies must be an array.');
    }

    payload.technologies = body.technologies
      .slice(0, 30)
      .map((item) => clean(item, 60))
      .filter(Boolean);
  }

  if (body.featured !== undefined) {
    payload.featured = Boolean(body.featured);
  }

  if (body.published !== undefined) {
    payload.published = Boolean(body.published);
  }

  if (body.displayOrder !== undefined) {
    const order = Number(body.displayOrder);

    if (!Number.isFinite(order)) {
      throw new Error('Display order must be a valid number.');
    }

    payload.displayOrder = order;
  }

  return payload;
}

async function uniqueSlug(title, excludeId = null) {
  const base = makeSlug(title) || 'project';
  let slug = base;
  let count = 1;

  while (
    await Project.exists({
      slug,
      ...(excludeId
        ? { _id: { $ne: excludeId } }
        : {}),
    })
  ) {
    count += 1;
    slug = `${base}-${count}`;
  }

  return slug;
}

export async function listProjects(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(req.query.limit) || 20)
  );

  const filter = {};

  // Admin can view drafts. Public visitors only see published projects.
  if (!req.admin) {
    filter.published = true;
  }

  if (req.query.featured === 'true') {
    filter.featured = true;
  }

  if (req.query.search) {
    const search = clean(req.query.search, 100).replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const [items, total] = await Promise.all([
    Project.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Project.countDocuments(filter),
  ]);

  res.json({
    items,
    total,
    page,
    pages: Math.ceil(total / limit),
  });
}

export async function getProject(req, res) {
  const value = clean(req.params.id, 160);

  const filter = mongoose.isValidObjectId(value)
    ? { _id: value }
    : { slug: value };

  if (!req.admin) {
    filter.published = true;
  }

  const item = await Project.findOne(filter);

  if (!item) {
    return res.status(404).json({
      message: 'Project not found.',
    });
  }

  res.json({ item });
}

export async function createProject(req, res) {
  let payload;

  try {
    payload = projectPayload(req.body);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  if (!payload.title || !payload.category) {
    return res.status(400).json({
      message: 'Project title and category are required.',
    });
  }

  if (!validUrl(payload.image) || !validUrl(payload.projectUrl)) {
    return res.status(400).json({
      message: 'Image and project links must be valid HTTP or HTTPS URLs.',
    });
  }

  payload.slug = await uniqueSlug(payload.title);

  const item = await Project.create(payload);

  res.status(201).json({
    message: 'Project created successfully.',
    item,
  });
}

export async function updateProject(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: 'Invalid project ID.',
    });
  }

  let updates;

  try {
    updates = projectPayload(req.body);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  if (updates.title !== undefined) {
    if (!updates.title) {
      return res.status(400).json({
        message: 'Project title cannot be empty.',
      });
    }

    updates.slug = await uniqueSlug(
      updates.title,
      req.params.id
    );
  }

  if (updates.category !== undefined && !updates.category) {
    return res.status(400).json({
      message: 'Project category cannot be empty.',
    });
  }

  if (
    (updates.image !== undefined && !validUrl(updates.image)) ||
    (updates.projectUrl !== undefined &&
      !validUrl(updates.projectUrl))
  ) {
    return res.status(400).json({
      message: 'Image and project links must be valid HTTP or HTTPS URLs.',
    });
  }

  const item = await Project.findByIdAndUpdate(
    req.params.id,
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!item) {
    return res.status(404).json({
      message: 'Project not found.',
    });
  }

  res.json({
    message: 'Project updated successfully.',
    item,
  });
}

export async function deleteProject(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: 'Invalid project ID.',
    });
  }

  const item = await Project.findByIdAndDelete(req.params.id);

  if (!item) {
    return res.status(404).json({
      message: 'Project not found.',
    });
  }

  res.json({
    message: 'Project deleted successfully.',
  });
}

export async function getProjectStats(req, res) {
  const [total, published, drafts, featured] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Project.countDocuments({ published: false }),
    Project.countDocuments({ featured: true }),
  ]);

  res.json({
    stats: {
      total,
      published,
      drafts,
      featured,
    },
  });
}

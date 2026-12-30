
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Project from "../models/Project.js";
import Category from "../models/Category.js";

const wordpressTechnologies = ["WordPress", "Elementor", "Astra Theme"];

const projects = [
  {
    title: "Bright Light Business Website",
    slug: "bright-light-business-website",
    category: "Business Website",
    description: "Business website project for Bright Light Projects.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img1.png",
    projectUrl: "https://brightlightprojects.org/",
    technologies: [...wordpressTechnologies],
    displayOrder: 1,
  },
  {
  title: "MERN Stack Clothing E-Commerce",
  slug: "mern-stack-clothing-ecommerce",
  category: "E-Commerce Website",
  description:
    "A full-stack clothing e-commerce platform built with the MERN stack, featuring product browsing and a modern online shopping experience.",
 image:
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=85",
  projectUrl: "https://mern-stack-cloth.vercel.app/",
  technologies: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "MERN Stack",
  ],
  displayOrder: 15,
},
  {
    title: "Bulholz Website Development",
    slug: "bulholz-website-development",
    category: "WordPress Development",
    description: "Website development project for Bulholz.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img2.png",
    projectUrl: "https://acsiusdevdemo.com/bulholz/",
    technologies: [...wordpressTechnologies],
    displayOrder: 2,
  },
  {
    title: "AR Photo Design Website",
    slug: "ar-photo-design-website",
    category: "Creative Website",
    description: "Creative website project for AR Photo Design.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img3.png",
    projectUrl: "https://arphotodesign.com/",
    technologies: [...wordpressTechnologies],
    displayOrder: 3,
  },
  {
    title: "Apache Interiors Website",
    slug: "apache-interiors-website",
    category: "Business Website",
    description: "Business website project for Apache Interiors.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img4.png",
    projectUrl: "https://1seoindia.com/apacheinteriors/",
    technologies: [...wordpressTechnologies],
    displayOrder: 4,
  },
  {
    title: "AceMind Tech Website",
    slug: "acemind-tech-website",
    category: "Digital Marketing",
    description: "Website project for AceMind Tech.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img5.png",
    projectUrl: "https://acemindtech.in/",
    technologies: [...wordpressTechnologies, "PHP"],
    displayOrder: 5,
  },
  {
    title: "Graphykal Website",
    slug: "graphykal-website",
    category: "Digital Marketing",
    description: "Website project for Graphykal.",
    image: "https://freelancer-sachin-web.vercel.app/assets/images/innerpage/project/project-img6.png",
    projectUrl: "https://graphykal.in/",
    technologies: [...wordpressTechnologies],
    displayOrder: 6,
  },
  {
    title: "WestCargo Website",
    slug: "westcargo-website",
    category: "Business Website",
    description: "Website project for WestCargo.",
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/westcargo/",
    technologies: [...wordpressTechnologies],
    displayOrder: 7,
  },
  {
    title: "ACTCAD Website",
    slug: "actcad-website",
    category: "Business Website",
    description: "Business website project for ACTCAD.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/actcad/",
    technologies: [...wordpressTechnologies],
    displayOrder: 8,
  },
  {
    title: "MiniCab4U Website",
    slug: "minicab4u-website",
    category: "Business Website",
    description: "Business website project for MiniCab4U.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/minicab4u",
    technologies: [...wordpressTechnologies],
    displayOrder: 9,
  },
  {
    title: "Vindaloo Website",
    slug: "vindaloo-website",
    category: "Business Website",
    description: "Website project for Vindaloo.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=85",
    projectUrl: "https://1seoindia.com/vindaloo/",
    technologies: [...wordpressTechnologies],
    displayOrder: 10,
  },
  {
    title: "Magician Website",
    slug: "magician-website",
    category: "Creative Website",
    description: "Creative website project.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/magician",
    technologies: [...wordpressTechnologies],
    displayOrder: 11,
  },
  {
    title: "Jermar Monuments Website",
    slug: "jermar-monuments-website",
    category: "Business Website",
    description: "Website project for Jermar Monuments.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/jermarmonuments/",
    technologies: [...wordpressTechnologies],
    displayOrder: 12,
  },
  {
    title: "Sea Kayak Greece Website",
    slug: "sea-kayak-greece-website",
    category: "Travel Website",
    description: "Website project for Sea Kayak Greece.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/seakayakgreece/",
    technologies: [...wordpressTechnologies],
    displayOrder: 13,
  },
  {
    title: "Nature Website",
    slug: "nature-website",
    category: "Business Website",
    description: "Business website project for Nature.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85",
    projectUrl: "https://acsiusdevdemo.com/nature",
    technologies: [...wordpressTechnologies],
    displayOrder: 14,
  },
];

function makeSlug(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function createMissingCategories() {
  const categoryNames = [
    ...new Set(projects.map((project) => project.category)),
  ];

  console.log("\nChecking project categories...\n");

  for (let index = 0; index < categoryNames.length; index += 1) {
    const name = categoryNames[index];
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const existing = await Category.findOne({
      name: {
        $regex: `^${escapedName}$`,
        $options: "i",
      },
    });

    if (existing) {
      console.log(`Category exists: ${existing.name}`);
      continue;
    }

    const baseSlug = makeSlug(name) || "category";
    let slug = baseSlug;
    let suffix = 1;

    while (await Category.exists({ slug })) {
      suffix += 1;
      slug = `${baseSlug}-${suffix}`;
    }

    const category = await Category.create({
      name,
      slug,
      description: "",
      active: true,
      displayOrder: index + 1,
    });

    console.log(`Category created: ${category.name}`);
  }

  return categoryNames;
}

async function seedProjects() {
  try {
    await connectDB();

    await createMissingCategories();

    console.log("\nSeeding projects...\n");

    for (const project of projects) {
      const saved = await Project.findOneAndUpdate(
        { slug: project.slug },
        {
          $set: {
            ...project,
            published: true,
          },
          $setOnInsert: {
            featured: false,
          },
        },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log(`Saved: ${saved.title}`);
      console.log(`Technologies: ${saved.technologies.join(", ")}`);
    }

    console.log("\n--------------------------------");
    console.log("PROJECT SEEDING COMPLETED");
    console.log("--------------------------------");
    console.log(
      `Categories checked: ${new Set(projects.map((p) => p.category)).size}`
    );
    console.log(`Projects saved: ${projects.length}`);
  } catch (error) {
    console.error("Project seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProjects();

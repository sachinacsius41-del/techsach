
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  UploadCloud,
  Image as ImageIcon,
  Link2,
  X,
  LoaderCircle,
  Plus,
  Layers3,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import adminService from "../services/adminService";

const initialForm = {
  title: "",
  category: "",
  description: "",
  image: "",
  projectUrl: "",
  technologies: "",
  featured: false,
  published: true,
  displayOrder: 0,
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function AdminProjectForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(editing);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [importing, setImporting] = useState(false);

  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [imageError, setImageError] = useState("");

  // Load categories from the admin API.
  async function loadCategories() {
    setCategoriesLoading(true);
    setCategoryError("");

    try {
      const response = await adminService.getCategories();

      // Support different response structures.
      const responseData = response?.data;

      const categoryList = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.categories)
          ? responseData.categories
          : Array.isArray(responseData?.items)
            ? responseData.items
            : Array.isArray(responseData?.data?.categories)
              ? responseData.data.categories
              : Array.isArray(responseData?.data?.items)
                ? responseData.data.items
                : [];

      // Normalize category records.
      const normalizedCategories = categoryList
        .filter((category) => category && category.name)
        .map((category) => ({
          ...category,
          name: String(category.name).trim(),
          active:
            category.active !== false &&
            category.isActive !== false,
        }))
        .filter((category) => category.name)
        .sort((a, b) => a.name.localeCompare(b.name));

      setCategories(normalizedCategories);

      if (normalizedCategories.length === 0) {
        setCategoryError(
          "No categories were returned by the API. Check your category endpoint and database."
        );
      }
    } catch (err) {
      console.error("Category loading error:", err);

      setCategories([]);

      setCategoryError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load categories. Please check your connection and try again."
      );
    } finally {
      setCategoriesLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  // Load existing project when editing.
  useEffect(() => {
    if (!editing) {
      setLoading(false);
      return;
    }

    let mounted = true;

    async function loadProject() {
      try {
        const { data } = await adminService.getProject(id);

        if (!mounted) return;

        const project = data.item || data.project || data;

        setForm({
          title: project.title || "",
          category: project.category || "",
          description: project.description || "",
          image: project.image || "",
          projectUrl: project.projectUrl || "",
          technologies: Array.isArray(project.technologies)
            ? project.technologies.join(", ")
            : "",
          featured: Boolean(project.featured),
          published: Boolean(project.published),
          displayOrder: project.displayOrder ?? 0,
        });
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load project."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadProject();

    return () => {
      mounted = false;
    };
  }, [editing, id]);

  function change(e) {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // Upload image from computer.
  async function uploadImage(file) {
    if (!file) return;

    setImageError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setImageError(
        "Please select a JPG, PNG, WEBP or GIF image."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setImageError("Image size must be less than 10 MB.");
      return;
    }

    setUploading(true);

    try {
      const { data } =
        await adminService.uploadProjectImage(file);

      const uploadedUrl = data.image?.url;

      if (!uploadedUrl) {
        throw new Error(
          "Cloudinary did not return an image URL."
        );
      }

      setForm((current) => ({
        ...current,
        image: uploadedUrl,
      }));
    } catch (err) {
      setImageError(
        err.response?.data?.message ||
          err.message ||
          "Unable to upload image."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  // Import image using URL.
  async function importImage() {
    const url = imageUrl.trim();

    if (!url) {
      setImageError("Please enter an image URL.");
      return;
    }

    setImageError("");
    setImporting(true);

    try {
      const { data } =
        await adminService.uploadProjectImageFromUrl(url);

      const uploadedUrl = data.image?.url;

      if (!uploadedUrl) {
        throw new Error(
          "Cloudinary did not return an image URL."
        );
      }

      setForm((current) => ({
        ...current,
        image: uploadedUrl,
      }));

      setImageUrl("");
    } catch (err) {
      setImageError(
        err.response?.data?.message ||
          err.message ||
          "Unable to import image."
      );
    } finally {
      setImporting(false);
    }
  }

  function removeImage() {
    setForm((current) => ({
      ...current,
      image: "",
    }));

    setImageError("");
  }

  // Save project.
  async function submit(e) {
    e.preventDefault();
    setError("");

    if (!form.category) {
      setError("Please select a project category.");
      return;
    }

    if (!form.title.trim()) {
      setError("Project title is required.");
      return;
    }

    setSaving(true);

    const payload = {
      ...form,
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      displayOrder: Number(form.displayOrder) || 0,
    };

    try {
      if (editing) {
        await adminService.updateProject(id, payload);
      } else {
        await adminService.createProject(payload);
      }

      navigate("/admin/projects", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save project."
      );
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    "mt-1.5 w-full rounded-lg border border-[#EAE5DE] bg-white px-3 py-2.5 text-xs text-[#39332C] outline-none placeholder:text-[#B3ACA2] focus:border-[#C9B394] focus:ring-0";

  const busy = uploading || importing;

  const selectedCategoryExists = categories.some(
    (category) => category.name === form.category
  );

  const existingInactiveCategory = categories.find(
    (category) =>
      category.name === form.category && !category.active
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-xs text-[#8A8379]">
        <LoaderCircle size={16} className="animate-spin" />
        Loading project details...
      </div>
    );
  }

  return (
    <div className="max-w-5xl pb-8">
      <Link
        to="/admin/projects"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A8379] transition hover:text-[#A37547]"
      >
        <ArrowLeft size={14} />
        Back to projects
      </Link>

      <div className="mb-5 mt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A37547]">
          Portfolio management
        </p>

        <h1 className="mt-1.5 text-2xl font-semibold text-[#29251F]">
          {editing ? "Edit project" : "Add project"}
        </h1>

        <p className="mt-1 text-xs text-[#8A8379]">
          Manage the details displayed on your portfolio.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      <form
        onSubmit={submit}
        className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm sm:p-5"
      >
        {/* BASIC DETAILS */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[#504940]">
            Project title *
            <input
              required
              name="title"
              value={form.title}
              onChange={change}
              className={fieldClass}
              placeholder="Project title"
            />
          </label>

          {/* CATEGORY */}
          <div>
            <label
              htmlFor="project-category"
              className="text-xs font-semibold text-[#504940]"
            >
              Project category *
            </label>

            <div className="relative">
              <select
                id="project-category"
                required
                name="category"
                value={form.category}
                onChange={change}
                disabled={categoriesLoading}
                className={`${fieldClass} disabled:cursor-wait disabled:bg-[#FAF9F6]`}
              >
                <option value="">
                  {categoriesLoading
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {editing &&
                  form.category &&
                  !selectedCategoryExists && (
                    <option value={form.category}>
                      {form.category} (existing project)
                    </option>
                  )}

                {categories
                  .filter(
                    (category) =>
                      category.active ||
                      category.name === form.category
                  )
                  .map((category) => (
                    <option
                      key={category._id || category.name}
                      value={category.name}
                    >
                      {category.name}
                      {!category.active ? " (Inactive)" : ""}
                    </option>
                  ))}
              </select>
            </div>

            {categoryError && !categoriesLoading && (
              <div className="mt-2 rounded-lg border border-amber-100 bg-amber-50 p-2.5">
                <p className="text-[10px] leading-relaxed text-amber-800">
                  {categoryError}
                </p>

                <button
                  type="button"
                  onClick={loadCategories}
                  className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#A37547] hover:underline"
                >
                  <RefreshCw size={11} />
                  Retry loading categories
                </button>
              </div>
            )}

            {!categoriesLoading && categories.length === 0 && (
              <Link
                to="/admin/categories"
                className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#A37547] hover:underline"
              >
                <Plus size={12} />
                Open category management
              </Link>
            )}

            {categories.length > 0 && (
              <Link
                to="/admin/categories"
                className="mt-2 inline-flex items-center gap-1 text-[10px] text-[#968E83] transition hover:text-[#A37547]"
              >
                <Layers3 size={11} />
                Manage categories
              </Link>
            )}

            {existingInactiveCategory && (
              <p className="mt-1 text-[10px] text-amber-700">
                This project currently uses an inactive category.
              </p>
            )}
          </div>

          <label className="text-xs font-semibold text-[#504940] sm:col-span-2">
            Description *
            <textarea
              required
              rows={3}
              name="description"
              value={form.description}
              onChange={change}
              className={`${fieldClass} resize-y`}
              placeholder="Describe the project..."
            />
          </label>
        </div>

        {/* IMAGE */}
        <div className="mt-5 border-t border-[#F0EDE8] pt-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#39332C]">
                Project image
              </h2>
              <p className="mt-0.5 text-[10px] text-[#968E83]">
                Upload from gallery or import an online image.
              </p>
            </div>

            <span className="text-[10px] text-[#A39B91]">
              Max 10 MB
            </span>
          </div>

          {form.image ? (
            <div className="relative mb-3 overflow-hidden rounded-lg border border-[#EAE5DE] bg-[#F8F6F2]">
              <div className="flex max-h-[210px] items-center justify-center">
                <img
                  src={form.image}
                  alt="Project preview"
                  className="max-h-[210px] w-full object-contain"
                  onError={() =>
                    setImageError(
                      "The image preview could not be loaded."
                    )
                  }
                />
              </div>

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[10px] font-semibold text-rose-600 shadow-sm transition hover:bg-rose-50"
              >
                <X size={12} />
                Remove
              </button>
            </div>
          ) : (
            <div className="mb-3 flex min-h-[95px] items-center justify-center gap-3 rounded-lg border border-dashed border-[#DCD4C9] bg-[#FAF9F6] px-4">
              <ImageIcon size={23} className="text-[#A37547]" />
              <div>
                <p className="text-xs font-semibold text-[#504940]">
                  No project image selected
                </p>
                <p className="mt-0.5 text-[10px] text-[#A39B91]">
                  Choose an image to preview it here.
                </p>
              </div>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-3 rounded-lg border border-[#EAE5DE] bg-white px-3 py-3 text-left transition hover:border-[#C9B394] hover:bg-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3EEE7] text-[#A37547]">
                {uploading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <UploadCloud size={18} />
                )}
              </span>

              <span>
                <span className="block text-xs font-semibold text-[#39332C]">
                  {uploading ? "Uploading..." : "Upload from gallery"}
                </span>
                <span className="mt-0.5 block text-[10px] text-[#968E83]">
                  JPG, PNG, WEBP or GIF
                </span>
              </span>
            </button>

            <div className="rounded-lg border border-[#EAE5DE] bg-white p-3">
              <div className="mb-2 flex items-center gap-2">
                <Link2 size={16} className="text-[#A37547]" />
                <span className="text-xs font-semibold text-[#39332C]">
                  Import using URL
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://image-url.com/photo.jpg"
                  className="min-w-0 flex-1 rounded-md border border-[#EAE5DE] px-2.5 py-2 text-[10px] text-[#39332C] outline-none placeholder:text-[#B3ACA2] focus:border-[#C9B394] focus:ring-0"
                />

                <button
                  type="button"
                  onClick={importImage}
                  disabled={busy || !imageUrl.trim()}
                  className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#29251F] px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-[#A37547] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {importing ? (
                    <LoaderCircle size={14} className="animate-spin" />
                  ) : (
                    "Import"
                  )}
                </button>
              </div>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => uploadImage(e.target.files?.[0])}
          />

          {imageError && (
            <p className="mt-2 rounded-md bg-rose-50 px-3 py-2 text-[10px] text-rose-700">
              {imageError}
            </p>
          )}
        </div>

        {/* OTHER DETAILS */}
        <div className="mt-5 grid gap-3.5 border-t border-[#F0EDE8] pt-5 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[#504940] sm:col-span-2">
            Live project URL
            <input
              name="projectUrl"
              type="url"
              value={form.projectUrl}
              onChange={change}
              className={fieldClass}
              placeholder="https://..."
            />
          </label>

          <label className="text-xs font-semibold text-[#504940]">
            Technologies
            <input
              name="technologies"
              value={form.technologies}
              onChange={change}
              className={fieldClass}
              placeholder="React, Node.js, MongoDB..."
            />
            <span className="mt-1 block text-[10px] font-normal text-[#A39B91]">
              Separate technologies using commas.
            </span>
          </label>

          <label className="text-xs font-semibold text-[#504940]">
            Display order
            <input
              name="displayOrder"
              type="number"
              min="0"
              value={form.displayOrder}
              onChange={change}
              className={fieldClass}
            />
          </label>
        </div>

        {/* SETTINGS */}
        <div className="mt-5 grid gap-3 border-t border-[#F0EDE8] pt-5 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] px-3 py-3 transition hover:border-[#C9B394]">
            <span>
              <span className="block text-xs font-semibold text-[#39332C]">
                Featured project
              </span>
              <span className="mt-0.5 block text-[10px] text-[#968E83]">
                Highlight on portfolio.
              </span>
            </span>

            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={change}
              className="h-4 w-4 shrink-0 accent-[#A37547]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] px-3 py-3 transition hover:border-[#C9B394]">
            <span>
              <span className="block text-xs font-semibold text-[#39332C]">
                Publish project
              </span>
              <span className="mt-0.5 block text-[10px] text-[#968E83]">
                Visible on public portfolio.
              </span>
            </span>

            <input
              type="checkbox"
              name="published"
              checked={form.published}
              onChange={change}
              className="h-4 w-4 shrink-0 accent-[#A37547]"
            />
          </label>
        </div>

        {/* ACTIONS */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F0EDE8] pt-4">
          <button
            type="submit"
            disabled={
              saving ||
              busy ||
              categoriesLoading ||
              !form.category
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}

            {saving
              ? "Saving..."
              : editing
                ? "Save changes"
                : "Create project"}
          </button>

          <Link
            to="/admin/projects"
            className="rounded-lg border border-[#EAE5DE] px-5 py-2.5 text-xs font-semibold text-[#6F685F] transition hover:bg-[#FAF8F5]"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

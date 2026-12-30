
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Layers3,
  FolderKanban,
  CheckCircle2,
  EyeOff,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import adminService from "../services/adminService";

const initialForm = {
  name: "",
  description: "",
  displayOrder: 0,
  active: true,
};

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modalOpen, setModalOpen] = useState(false);

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const { data } = await adminService.getCategories();

      const allCategories = Array.isArray(data.categories)
        ? data.categories
        : Array.isArray(data.items)
          ? data.items
          : [];

      setCategories(allCategories);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function openAdd() {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function openEdit(category) {
    setEditingId(category._id);

    setForm({
      name: category.name || "",
      description: category.description || "",
      displayOrder: category.displayOrder ?? 0,
      active: Boolean(category.active),
    });

    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm(initialForm);
    setError("");
  }

  function change(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function submit(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        displayOrder: Number(form.displayOrder),
        active: form.active,
      };

      if (editingId) {
        await adminService.updateCategory(editingId, payload);
        setSuccess("Category updated successfully.");
      } else {
        await adminService.createCategory(payload);
        setSuccess("Category created successfully.");
      }

      setModalOpen(false);
      setEditingId(null);
      setForm(initialForm);

      await loadCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save category."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(category) {
    try {
      setError("");
      setSuccess("");

      await adminService.updateCategory(category._id, {
        active: !category.active,
      });

      setSuccess(
        category.active
          ? "Category deactivated."
          : "Category activated."
      );

      await loadCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update category status."
      );
    }
  }

  async function removeCategory(category) {
    const confirmed = window.confirm(
      `Delete "${category.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await adminService.deleteCategory(category._id);

      setSuccess("Category deleted successfully.");

      await loadCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete category."
      );
    }
  }

  const filteredCategories = categories.filter((category) =>
    `${category.name} ${category.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  const activeCount = categories.filter(
    (category) => category.active
  ).length;

  const inactiveCount = categories.length - activeCount;

  const totalProjects = categories.reduce(
    (sum, category) =>
      sum + (category.projectCount || 0),
    0
  );

  const fieldClass =
    "mt-1.5 w-full rounded-lg border border-[#EAE5DE] bg-white px-3 py-2.5 text-xs text-[#39332C] outline-none placeholder:text-[#B3ACA2] focus:border-[#C9B394] focus:ring-0";

  return (
    <div className="max-w-7xl pb-8">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A37547]">
            Portfolio management
          </p>

          <h1 className="mt-1.5 text-2xl font-semibold text-[#29251F]">
            Categories
          </h1>

          <p className="mt-1 text-xs text-[#8A8379]">
            Manage and organize all your portfolio project categories.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29251F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547]"
        >
          <Plus size={15} />
          Add Category
        </button>
      </div>

      {/* NOTIFICATIONS */}
      {error && !modalOpen && (
        <div className="mt-5 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-5 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
          {success}
        </div>
      )}

      {/* STATISTICS */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8379]">
              Total Categories
            </span>
            <Layers3 size={18} className="text-[#A37547]" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {categories.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8379]">
              Active Categories
            </span>
            <CheckCircle2 size={18} className="text-emerald-600" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {activeCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8379]">
              Inactive Categories
            </span>
            <EyeOff size={18} className="text-[#A37547]" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {inactiveCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE5DE] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#8A8379]">
              Projects Assigned
            </span>
            <FolderKanban size={18} className="text-[#A37547]" />
          </div>

          <p className="mt-3 text-2xl font-semibold text-[#29251F]">
            {totalProjects}
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#EAE5DE] bg-white p-3 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A39B91]"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search all categories..."
            className="w-full rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] py-2.5 pl-9 pr-3 text-xs text-[#39332C] outline-none placeholder:text-[#A39B91] focus:border-[#C9B394] focus:ring-0"
          />
        </div>

        <button
          type="button"
          onClick={loadCategories}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#EAE5DE] px-4 py-2.5 text-xs font-semibold text-[#6D665D] transition hover:bg-[#FAF8F5] disabled:opacity-50"
        >
          <RefreshCw
            size={14}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* CATEGORY TABLE */}
      <div className="mt-5 overflow-hidden rounded-xl border border-[#EAE5DE] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#EEEAE4] px-4 py-4 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold text-[#39332C]">
              All Categories
            </h2>

            <p className="mt-1 text-[10px] text-[#A39B91]">
              Showing {filteredCategories.length} of {categories.length} categories
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-xs text-[#8A8379]">
            <LoaderCircle size={16} className="animate-spin" />
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Layers3
              size={30}
              className="mx-auto text-[#C4B9AA]"
            />

            <h3 className="mt-3 text-sm font-semibold text-[#39332C]">
              No categories found
            </h3>

            <p className="mt-1 text-xs text-[#968E83]">
              {search
                ? "Try another search term."
                : "Add a category to organize your projects."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openAdd}
                className="mt-4 text-xs font-semibold text-[#A37547]"
              >
                + Create your first category
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-[#FAF9F6]">
                  <tr className="text-[10px] font-bold uppercase tracking-wider text-[#9A9288]">
                    <th className="px-5 py-3">Category</th>
                    <th className="px-4 py-3">Projects</th>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0EDE8]">
                  {filteredCategories.map((category) => (
                    <tr
                      key={category._id}
                      className="transition hover:bg-[#FCFBF9]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3EEE7] text-[#A37547]">
                            <Layers3 size={17} />
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-[#39332C]">
                              {category.name}
                            </p>

                            <p className="mt-1 max-w-xs truncate text-[10px] text-[#A39B91]">
                              {category.description || "No description"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="rounded-full bg-[#F5F2ED] px-3 py-1.5 text-[10px] font-semibold text-[#776A5A]">
                          {category.projectCount || 0} projects
                        </span>
                      </td>

                      <td className="px-4 py-4 text-xs text-[#777168]">
                        {category.displayOrder ?? 0}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${
                            category.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {category.active ? (
                            <CheckCircle2 size={11} />
                          ) : (
                            <EyeOff size={11} />
                          )}

                          {category.active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleStatus(category)}
                            title={
                              category.active
                                ? "Deactivate category"
                                : "Activate category"
                            }
                            className="rounded-lg p-2 text-[#8A8379] transition hover:bg-[#F5F2ED] hover:text-[#A37547]"
                          >
                            {category.active ? (
                              <EyeOff size={15} />
                            ) : (
                              <CheckCircle2 size={15} />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEdit(category)}
                            title="Edit category"
                            className="rounded-lg p-2 text-[#8A8379] transition hover:bg-[#F5F2ED] hover:text-[#A37547]"
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => removeCategory(category)}
                            title="Delete category"
                            className="rounded-lg p-2 text-[#A39B91] transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}
            <div className="divide-y divide-[#F0EDE8] md:hidden">
              {filteredCategories.map((category) => (
                <div key={category._id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3EEE7] text-[#A37547]">
                      <Layers3 size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xs font-semibold text-[#39332C]">
                          {category.name}
                        </h3>

                        <span
                          className={`rounded-full px-2 py-1 text-[9px] font-semibold ${
                            category.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {category.active ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <p className="mt-1 text-[10px] leading-5 text-[#968E83]">
                        {category.description || "No description"}
                      </p>

                      <p className="mt-2 text-[10px] text-[#8A8379]">
                        {category.projectCount || 0} projects · Order{" "}
                        {category.displayOrder ?? 0}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(category)}
                      title={
                        category.active ? "Deactivate" : "Activate"
                      }
                      className="rounded-lg border border-[#EAE5DE] p-2 text-[#8A8379]"
                    >
                      {category.active ? (
                        <EyeOff size={14} />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEdit(category)}
                      title="Edit"
                      className="rounded-lg border border-[#EAE5DE] p-2 text-[#8A8379]"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => removeCategory(category)}
                      title="Delete"
                      className="rounded-lg border border-[#EAE5DE] p-2 text-rose-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-[2px]">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#EAE5DE] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EEEAE4] px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-[#29251F]">
                  {editingId ? "Edit Category" : "Add Category"}
                </h2>

                <p className="mt-1 text-[10px] text-[#968E83]">
                  Enter your category details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-[#8A8379] transition hover:bg-[#F5F2ED]"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={submit} className="p-5">
              {error && (
                <div className="mb-4 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2.5 text-xs text-rose-700">
                  {error}
                </div>
              )}

              <label className="block text-xs font-semibold text-[#504940]">
                Category Name *

                <input
                  autoFocus
                  required
                  name="name"
                  value={form.name}
                  onChange={change}
                  placeholder="e.g. Business Website"
                  className={fieldClass}
                />
              </label>

              <label className="mt-4 block text-xs font-semibold text-[#504940]">
                Description

                <textarea
                  rows={3}
                  name="description"
                  value={form.description}
                  onChange={change}
                  placeholder="Short category description..."
                  className={`${fieldClass} resize-y`}
                />
              </label>

              <label className="mt-4 block text-xs font-semibold text-[#504940]">
                Display Order

                <input
                  type="number"
                  min="0"
                  name="displayOrder"
                  value={form.displayOrder}
                  onChange={change}
                  className={fieldClass}
                />
              </label>

              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-lg border border-[#EAE5DE] bg-[#FAF9F6] px-3 py-3">
                <span>
                  <span className="block text-xs font-semibold text-[#39332C]">
                    Active category
                  </span>

                  <span className="mt-1 block text-[10px] text-[#968E83]">
                    Available for selecting in projects.
                  </span>
                </span>

                <input
                  type="checkbox"
                  name="active"
                  checked={form.active}
                  onChange={change}
                  className="h-4 w-4 accent-[#A37547]"
                />
              </label>

              <div className="mt-5 flex justify-end gap-2 border-t border-[#EEEAE4] pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg border border-[#EAE5DE] px-4 py-2.5 text-xs font-semibold text-[#6D665D] transition hover:bg-[#FAF8F5]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#29251F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A37547] disabled:opacity-60"
                >
                  {saving ? (
                    <LoaderCircle
                      size={14}
                      className="animate-spin"
                    />
                  ) : (
                    <Save size={14} />
                  )}

                  {saving ? "Saving..." : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

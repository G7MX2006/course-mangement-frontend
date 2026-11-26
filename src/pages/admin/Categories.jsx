import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Edit3, Image as ImageIcon, PlusCircle, Trash2 } from "lucide-react";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../../features/categories/categoriesApi";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import { PageTransition } from "../../components/common/Motion";
import { FALLBACK_CATEGORY, getTopicFallback, imgSrc } from "../../utils/helpers";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", image: "" });
  const [saving, setSaving] = useState(false);

  const load = () =>
    getCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", image: "" });
    setOpen(true);
  };

  const openEdit = (c) => {
    setEditing(c);
    setForm({ title: c.title, image: c.image || "" });
    setOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateCategory(editing._id, form);
        toast.success("Category updated");
      } else {
        await createCategory(form);
        toast.success("Category created");
      }
      setOpen(false);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      toast.success("Category deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading categories..." />;

  return (
    <PageTransition>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Taxonomy
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Categories
            </h1>
          </div>
          <Button onClick={openCreate}>
            <PlusCircle size={16} /> Add Category
          </Button>
        </div>

        {!categories.length ? (
          <div className="mt-8">
            <EmptyState
              title="No categories yet"
              description="Add categories so instructors can organize their courses."
              action={<Button onClick={openCreate}>Add First Category</Button>}
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => {
              const fallback = getTopicFallback(c.title, FALLBACK_CATEGORY);
              return (
                <div
                  key={c._id}
                  className="glow-card overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="relative aspect-video overflow-hidden bg-bg-secondary">
                    <img
                      src={imgSrc(c.image, fallback)}
                      alt={c.title}
                      onError={(e) => {
                        if (e.currentTarget.src !== fallback) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <h3 className="truncate font-bold text-text">{c.title}</h3>
                    <div className="flex shrink-0 gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(c)}>
                        <Edit3 size={13} /> Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => onDelete(c._id)}>
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={editing ? "Edit Category" : "New Category"}
        >
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              label="Title"
              name="title"
              required
              minLength={3}
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
            <Input
              label="Image URL"
              name="image"
              icon={ImageIcon}
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              placeholder="https://images.unsplash.com/..."
            />
            {form.image && (
              <div className="overflow-hidden rounded-xl border border-border bg-bg-secondary">
                <img
                  src={form.image}
                  alt="Category preview"
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}
            <Button type="submit" loading={saving} className="w-full">
              {editing ? "Save Changes" : "Create Category"}
            </Button>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
}

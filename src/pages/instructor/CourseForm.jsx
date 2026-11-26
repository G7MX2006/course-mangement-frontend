import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Image as ImageIcon } from "lucide-react";
import { createCourse, getCourse, updateCourse } from "../../features/courses/coursesApi";
import { getCategories } from "../../features/categories/categoriesApi";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import { PageTransition } from "../../components/common/Motion";

export default function CourseForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    categoryId: "",
  });

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    getCourse(id)
      .then((res) => {
        const c = res.data.course;
        setForm({
          title: c.title || "",
          description: c.description || "",
          image: c.image || "",
          categoryId: c.categoryId?._id || c.categoryId || "",
        });
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) {
        await updateCourse(id, form);
        toast.success("Course updated");
        navigate("/instructor/courses");
      } else {
        const { data } = await createCourse(form);
        toast.success("Course created");
        navigate(`/instructor/courses/${data.course._id}/lessons`);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-accent-text"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-text sm:text-3xl">
          {isEdit ? "Edit Course" : "Create New Course"}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Provide clear course details and a clean thumbnail URL.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-6 space-y-5 rounded-2xl border border-border bg-card p-6"
        >
          <Input
            label="Title"
            name="title"
            required
            minLength={3}
            placeholder="e.g. Modern React & TypeScript Masterclass"
            value={form.title}
            onChange={onChange}
          />

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-text-secondary">
              Description
            </label>
            <textarea
              name="description"
              required
              rows={5}
              placeholder="Describe what students will learn and build..."
              value={form.description}
              onChange={onChange}
              className="w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text placeholder-muted outline-none transition focus:border-[#10B981] focus:bg-card focus:ring-2 focus:ring-[#10B981]/20"
            />
          </div>

          <Input
            label="Thumbnail Image URL"
            name="image"
            icon={ImageIcon}
            required
            value={form.image}
            onChange={onChange}
            placeholder="https://images.unsplash.com/..."
          />

          {form.image && (
            <div className="overflow-hidden rounded-xl border border-border bg-bg-secondary">
              <img
                src={form.image}
                alt="Course thumbnail preview"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <Select
            label="Category"
            name="categoryId"
            required
            value={form.categoryId}
            onChange={onChange}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </Select>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" loading={saving}>
              {isEdit ? "Save Changes" : "Create & Add Lessons"}
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </PageTransition>
  );
}

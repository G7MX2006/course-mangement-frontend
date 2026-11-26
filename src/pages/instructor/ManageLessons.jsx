import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Clock, Edit3, PlusCircle, Trash2, Video } from "lucide-react";
import {
  createLesson,
  deleteLesson,
  getCourseLessons,
  updateLesson,
} from "../../features/lessons/lessonsApi";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import { PageTransition } from "../../components/common/Motion";

const emptyForm = {
  title: "",
  content: "",
  videoUrl: "",
  order: 1,
  duration: 0,
};

export default function ManageLessons() {
  const { id: courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () =>
    getCourseLessons(courseId)
      .then((res) => setLessons(res.data.lessons || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, [courseId]);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, order: (lessons.at(-1)?.order || 0) + 1 });
    setOpen(true);
  };

  const openEdit = (lesson) => {
    setEditing(lesson);
    setForm({
      title: lesson.title,
      content: lesson.content || "",
      videoUrl: lesson.videoUrl || "",
      order: lesson.order,
      duration: lesson.duration || 0,
    });
    setOpen(true);
  };

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        order: Number(form.order),
        duration: Number(form.duration) || 0,
        courseId,
      };
      if (editing) {
        await updateLesson(editing._id, payload);
        toast.success("Lesson updated");
      } else {
        await createLesson(payload);
        toast.success("Lesson created");
      }
      setOpen(false);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (lessonId) => {
    if (!confirm("Delete this lesson?")) return;
    try {
      await deleteLesson(lessonId);
      toast.success("Lesson deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading course lessons..." />;

  return (
    <PageTransition>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/instructor/courses"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-accent-text"
            >
              <ArrowLeft size={14} /> My courses
            </Link>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Manage Lessons
            </h1>
          </div>
          <Button onClick={openCreate}>
            <PlusCircle size={16} /> Add Lesson
          </Button>
        </div>

        {!lessons.length ? (
          <div className="mt-8">
            <EmptyState
              title="No lessons yet"
              description="Add your first lesson with a YouTube URL to build the course curriculum."
              action={<Button onClick={openCreate}>Add First Lesson</Button>}
            />
          </div>
        ) : (
          <div className="mt-8 space-y-3">
            {lessons.map((l) => (
              <div
                key={l._id}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-[#10B981]/40 sm:flex-row sm:items-center"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/15 text-sm font-bold text-accent-text">
                  {l.order}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-text">{l.title}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="inline-flex max-w-xs items-center gap-1 truncate">
                      <Video size={13} className="shrink-0 text-[#10B981]" />
                      <span className="truncate">{l.videoUrl}</span>
                    </span>
                    {l.duration ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} /> {l.duration} min
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(l)}>
                    <Edit3 size={14} /> Edit
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => onDelete(l._id)}>
                    <Trash2 size={14} /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={editing ? "Edit Lesson" : "Add New Lesson"}
          size="lg"
        >
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              label="Title"
              name="title"
              required
              value={form.title}
              onChange={onChange}
            />
            <Input
              label="YouTube URL"
              name="videoUrl"
              icon={Video}
              required
              value={form.videoUrl}
              onChange={onChange}
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-text-secondary">
                Content / Notes
              </label>
              <textarea
                name="content"
                required
                rows={4}
                value={form.content}
                onChange={onChange}
                className="w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Order"
                name="order"
                type="number"
                min={1}
                required
                value={form.order}
                onChange={onChange}
              />
              <Input
                label="Duration (min)"
                name="duration"
                type="number"
                min={0}
                value={form.duration}
                onChange={onChange}
              />
            </div>
            <Button type="submit" loading={saving} className="w-full">
              {editing ? "Save Changes" : "Create Lesson"}
            </Button>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
}

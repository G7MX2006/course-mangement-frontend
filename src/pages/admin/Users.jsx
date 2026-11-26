import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ChevronLeft, ChevronRight, UserX } from "lucide-react";
import {
  deactivateUser,
  getUsers,
  updateUserRole,
  updateUserStatus,
} from "../../features/users/usersApi";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Select from "../../components/common/Select";
import { PageTransition } from "../../components/common/Motion";
import { formatDate, fullName, userInitials } from "../../utils/helpers";

export default function AdminUsers() {
  const [data, setData] = useState({ users: [], page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const load = (p = page) => {
    setLoading(true);
    getUsers({ page: p, limit: 20 })
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const onRole = async (id, role) => {
    try {
      await updateUserRole(id, role);
      toast.success("Role updated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const onStatus = async (id, status) => {
    try {
      await updateUserStatus(id, status);
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const onDeactivate = async (id) => {
    if (!confirm("Deactivate this user?")) return;
    try {
      await deactivateUser(id);
      toast.success("User deactivated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading && !data.users?.length) return <Loader label="Loading users..." />;

  return (
    <PageTransition>
      <div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
            Access Control
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
            Users
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Update roles, toggle account statuses, or deactivate accounts.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-border bg-bg-secondary text-xs uppercase tracking-wider text-text-secondary">
              <tr>
                <th className="px-4 py-3.5 font-semibold">User</th>
                <th className="px-4 py-3.5 font-semibold">Email</th>
                <th className="px-4 py-3.5 font-semibold">Role</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-4 py-3.5 font-semibold">Joined</th>
                <th className="px-4 py-3.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {(data.users || []).map((u) => (
                <tr key={u._id} className="transition hover:bg-surface/50">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface text-xs font-bold text-accent-text">
                        {userInitials(u)}
                      </span>
                      <span className="font-medium text-text">{fullName(u)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <Select
                      value={u.role}
                      onChange={(e) => onRole(u._id, e.target.value)}
                      className="min-w-[130px]"
                    >
                      <option value="student">student</option>
                      <option value="instructor">instructor</option>
                      <option value="admin">admin</option>
                    </Select>
                  </td>
                  <td className="px-4 py-3.5">
                    <Select
                      value={u.status}
                      onChange={(e) => onStatus(u._id, e.target.value)}
                      className="min-w-[120px]"
                    >
                      <option value="active">active</option>
                      <option value="inactive">inactive</option>
                    </Select>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-muted">
                    {formatDate(u.createdAt)}
                  </td>
                  <td className="px-4 py-3.5">
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => onDeactivate(u._id)}
                    >
                      <UserX size={14} /> Deactivate
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <Button
              size="sm"
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft size={15} /> Previous
            </Button>
            <span className="rounded-xl border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-text-secondary">
              Page <span className="text-text">{data.page}</span> /{" "}
              <span className="text-text">{data.totalPages}</span>
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={page >= data.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next <ChevronRight size={15} />
            </Button>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

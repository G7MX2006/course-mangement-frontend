import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { KeyRound, Shield, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { changePassword, getProfile, updateProfile } from "../../features/users/usersApi";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import { PageTransition } from "../../components/common/Motion";
import { fullName, userInitials } from "../../utils/helpers";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profileForm, setProfileForm] = useState({
    firstName: "",
    secondName: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    getProfile()
      .then((res) => {
        const u = res.data.user || user;
        if (u) {
          setProfileForm({
            firstName: u.firstName || "",
            secondName: u.secondName || "",
          });
        }
      })
      .catch(() => {
        if (user) {
          setProfileForm({
            firstName: user.firstName || "",
            secondName: user.secondName || "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, [user]);

  const onSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { data } = await updateProfile(profileForm);
      if (data.user) setUser(data.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const onSavePassword = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      await changePassword(passwordForm);
      setPasswordForm({ currentPassword: "", newPassword: "" });
      toast.success("Password updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] text-lg font-bold text-[#080B0A]">
            {userInitials(user)}
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">{fullName(user)}</h1>
            <p className="text-sm text-text-secondary">{user?.email}</p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent-text">
              <Shield size={11} /> {user?.role}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          <form
            onSubmit={onSaveProfile}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <User size={18} className="text-accent-text" />
              <h2 className="text-base font-bold text-text">Profile Information</h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input
                label="First Name"
                name="firstName"
                required
                minLength={2}
                value={profileForm.firstName}
                onChange={(e) =>
                  setProfileForm((f) => ({ ...f, firstName: e.target.value }))
                }
              />
              <Input
                label="Last Name"
                name="secondName"
                required
                minLength={2}
                value={profileForm.secondName}
                onChange={(e) =>
                  setProfileForm((f) => ({ ...f, secondName: e.target.value }))
                }
              />
            </div>

            <div className="mt-5 flex justify-end">
              <Button type="submit" loading={savingProfile}>
                Save Changes
              </Button>
            </div>
          </form>

          <form
            onSubmit={onSavePassword}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <KeyRound size={18} className="text-accent-text" />
              <h2 className="text-base font-bold text-text">Change Password</h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input
                label="Current Password"
                name="currentPassword"
                type="password"
                required
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm((f) => ({ ...f, currentPassword: e.target.value }))
                }
              />
              <Input
                label="New Password"
                name="newPassword"
                type="password"
                required
                minLength={8}
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm((f) => ({ ...f, newPassword: e.target.value }))
                }
              />
            </div>

            <div className="mt-5 flex justify-end">
              <Button type="submit" variant="secondary" loading={savingPassword}>
                Update Password
              </Button>
            </div>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}

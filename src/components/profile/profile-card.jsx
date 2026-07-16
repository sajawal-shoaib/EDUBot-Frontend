import { useState, useEffect } from "react";
import { Pencil, Check, X } from "lucide-react";

import { Card } from "../../ui/card";
import Button from "../../ui/button";
import { getInitials, formatDate } from "../../utils/helpers";

/**
 * <ProfileCard profile={{ name, email, bio, joinedAt, stats }} onSave={fn} isSaving={false} />
 */
function ProfileCard({ profile, onSave, isSaving = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(profile?.bio || "");

  useEffect(() => {
    setBio(profile?.bio || "");
  }, [profile]);

  function handleSave() {
    onSave({ bio: bio.trim() });
    setIsEditing(false);
  }

  function handleCancel() {
    setBio(profile?.bio || "");
    setIsEditing(false);
  }

  const stats = profile?.stats || {};

  return (
    <Card>
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700">
          {getInitials(profile?.name) || "U"}
        </div>

        <div className="mt-4 flex-1 sm:ml-6 sm:mt-0">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {profile?.name || "Your Name"}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{profile?.email}</p>
          {profile?.joinedAt && (
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Member since {formatDate(profile.joinedAt)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 dark:border-slate-700 pt-6">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">About</p>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline"
            >
              <Pencil size={12} />
              Edit
            </button>
          )}
        </div>

        {isEditing ? (
          <div>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us a bit about yourself and what you're studying..."
              className="w-full resize-none rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm leading-6 outline-none focus:border-indigo-400 dark:focus:border-indigo-400"
              rows={3}
            />
            <div className="mt-3 flex justify-end gap-2">
              <Button variant="outline" size="sm" icon={X} onClick={handleCancel}>
                Cancel
              </Button>
              <Button size="sm" icon={Check} onClick={handleSave} isLoading={isSaving}>
                Save
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
            {profile?.bio || "No bio yet — click edit to add one."}
          </p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-700 pt-6 sm:grid-cols-4">
        {[
          { label: "Study Hours", value: stats.studyHours ?? "—" },
          { label: "Quizzes Taken", value: stats.quizzesTaken ?? "—" },
          { label: "Avg. Score", value: stats.avgScore ? `${stats.avgScore}%` : "—" },
          { label: "Day Streak", value: stats.streakDays ?? "—" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default ProfileCard;

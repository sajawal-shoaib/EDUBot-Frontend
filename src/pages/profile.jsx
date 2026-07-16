import { useEffect, useState } from "react";

import ProfileCard from "../components/profile/profile-card";
import AchievementCard from "../components/profile/achievement-card";
import Loader from "../ui/laoder";
import { fetchProfile, updateProfile, fetchAchievements } from "../services/profile.service";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    Promise.all([fetchProfile(), fetchAchievements()])
      .then(([profileData, achievementsData]) => {
        setProfile(profileData);
        setAchievements(achievementsData);
      })
      .catch(() => {
        setProfile(null);
        setAchievements([]);
      })
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSave(payload) {
    setIsSaving(true);

    try {
      const updated = await updateProfile(payload);
      setProfile((prev) => ({ ...prev, ...updated }));
    } catch (err) {
      alert(err.message || "Couldn't save your profile yet.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return <Loader fullScreen label="Loading your profile..." />;
  }

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your account details, study stats, and achievements.
        </p>
      </div>

      <ProfileCard profile={profile} onSave={handleSave} isSaving={isSaving} />

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          Achievements ({achievements.filter((a) => a.isUnlocked).length}/
          {achievements.length})
        </h3>

        {achievements.length === 0 ? (
          <p className="text-sm text-slate-400 dark:text-slate-500">
            No achievements yet — keep studying to unlock some.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Profile;

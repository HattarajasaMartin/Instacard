import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { profileService, ProfileData } from "../services/profileService";
import { linkService } from "../services/linkService";

const THEME_CLASSES: Record<string, string> = {
  default: "bg-gradient-to-tr from-[#f2ecff] to-[#dcf5f0]",
  dark: "bg-slate-900 text-white",
  sunset: "bg-gradient-to-tr from-orange-100 to-amber-200",
  forest: "bg-gradient-to-tr from-emerald-50 to-teal-100",
};

const Preview: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const targetUser = username || "username_kamu";
      const data = await profileService.getProfile(targetUser);
      setProfile(data);
      setLoading(false);
    };
    fetchProfile();
  }, [username]);

  const handleLinkClick = (linkId: number) => {
    // Jalankan analitik di background
    linkService.trackClick(linkId).catch(err => console.error("Analitik error", err));
  };

  if (loading) return <div className="text-center p-20">Loading...</div>;
  if (!profile) return <div className="text-center p-20">User tidak ditemukan</div>;

  return (
    <section className={`min-h-screen flex items-center justify-center p-4 ${THEME_CLASSES[profile.theme] || THEME_CLASSES.default}`}>
      <div className="w-full max-w-[360px] rounded-[32px] bg-white/80 backdrop-blur-lg p-8 shadow-2xl border border-white/50">
        <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 to-emerald-400 shadow-inner" />
        <h1 className="mt-5 text-center text-2xl font-bold text-slate-800">@{profile.username}</h1>
        <p className="mt-2 text-center text-sm text-slate-500">{profile.headline}</p>

        <div className="mt-8 space-y-4">
          {profile.links?.filter(l => l.active).map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleLinkClick(link.id)}
              style={{ backgroundColor: profile.customColor || "#7026df" }}
              className="block w-full rounded-2xl py-4 px-6 text-center text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98] z-10"
            >
              {link.title}
            </a>
          ))}
        </div>
        <p className="mt-10 text-center text-[10px] font-bold text-slate-300 tracking-widest uppercase">InstaCard</p>
      </div>
    </section>
  );
};

export default Preview;
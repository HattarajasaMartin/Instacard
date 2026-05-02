import React from "react";
import { useNavigate } from "react-router-dom";

type LinkItem = {
  id: number;
  title: string;
  url: string;
  active: boolean;
};

const initialLinks: LinkItem[] = [
  {
    id: 1,
    title: "WhatsApp",
    url: "https://wa.me/6281234567890",
    active: true,
  },
  {
    id: 2,
    title: "Instagram",
    url: "https://instagram.com/username",
    active: true,
  },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [links, setLinks] = React.useState<LinkItem[]>(initialLinks);
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newUrl, setNewUrl] = React.useState("");

  const moveLink = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= links.length) return;
    setLinks((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated;
    });
  };

  const handleDragStart = (index: number) => setDraggedIndex(index);

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      return;
    }
    moveLink(draggedIndex, targetIndex);
    setDraggedIndex(null);
  };

  const handleAddLink = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;

    setLinks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newTitle.trim(),
        url: newUrl.trim(),
        active: true,
      },
    ]);

    setNewTitle("");
    setNewUrl("");
    setIsAddModalOpen(false);
  };

  return (
    <section className="mx-auto min-h-screen w-full max-w-none px-3 py-4 sm:px-5 sm:py-6 xl:px-8">
      <div className="min-h-[calc(100vh-2rem)] rounded-3xl border border-[#d8d1ea] bg-white/90 p-4 shadow-[0_24px_70px_rgba(56,31,112,0.12)] sm:min-h-[calc(100vh-3rem)] sm:p-6">
        <div className="grid h-full gap-4 xl:grid-cols-[280px_minmax(0,1fr)_420px]">
          <aside className="rounded-2xl border border-[#ded7ef] bg-[#fcfbff] p-5 shadow-sm xl:h-full">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8e86a1]">
              My InstaCard
            </p>
            <nav className="mt-3 space-y-1">
              <button className="w-full rounded-lg bg-[#f1ebff] px-3 py-2 text-left text-sm font-semibold text-[#4a149d]">
                Links
              </button>
              <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#4f4a59] hover:bg-[#f7f4fd]">
                Design
              </button>
              <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#4f4a59] hover:bg-[#f7f4fd]">
                Audience
              </button>
              <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#4f4a59] hover:bg-[#f7f4fd]">
                Settings
              </button>
            </nav>
            <button
              onClick={() => navigate("/login")}
              className="mt-6 w-full rounded-lg border border-[#d6cfee] px-3 py-2 text-sm font-medium text-[#321c7e] hover:bg-[#f7f4fd]">
              Logout
            </button>
          </aside>

          <main className="rounded-2xl border border-[#ded7ef] bg-[#fcfbff] shadow-sm xl:h-full">
            <div className="border-b border-[#ebe5f6] px-6 py-5">
              <h1 className="text-2xl font-bold text-[#101b3b]">Links</h1>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-xl border border-[#e2dbf2] bg-[#fcfbff] p-4">
                <p className="text-sm font-semibold text-[#1b1a24]">Profile</p>
                <p className="mt-1 text-sm text-[#5b5669]">
                  username - Bio singkat kamu
                </p>
              </div>

              <div className="gap-3 sm:grid-cols-2">
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-[#7026df] text-base font-semibold text-white hover:bg-[#5c1ec0]">
                  + Add
                </button>
              </div>

              <div className="space-y-3">
                {links.map((link, index) => (
                  <article
                    key={link.id}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(index)}
                    onDragEnd={() => setDraggedIndex(null)}
                    className={`rounded-xl border border-[#e2dbf2] bg-white p-4 shadow-sm transition ${
                      draggedIndex === index ? "opacity-50" : "opacity-100"
                    }`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-[#1b1a24]">
                          {link.title}
                        </p>
                        <p className="mt-1 break-all text-sm text-[#605b6f]">
                          {link.url}
                        </p>
                      </div>
                      <span
                        className="cursor-grab select-none text-lg leading-none text-[#8a80a4]"
                        aria-hidden="true">
                        ::
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </main>

          <aside className="rounded-2xl border border-[#ded7ef] bg-[#fcfbff] p-6 shadow-sm xl:h-full">
            <p className="text-sm font-semibold text-[#1b1a24]">Live Preview</p>
            <div className="mx-auto mt-5 w-full max-w-[300px] rounded-[30px] border border-[#e1daef] bg-[#f6f3fd] p-5">
              <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-r from-[#5f21c7] to-[#05aa82]" />
              <p className="mt-4 text-center text-lg font-bold text-[#18182a]">
                username
              </p>
              <p className="text-center text-xs text-[#5f5a6e]">
                Bio singkat kamu
              </p>
              <div className="mt-5 space-y-2">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full rounded-lg bg-white px-3 py-2.5 text-center text-sm font-medium text-[#2a2750] shadow-sm transition hover:bg-[#f5f1ff]">
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e123a]/35 px-4">
          <div className="w-full max-w-md rounded-2xl border border-[#d8d1ea] bg-white p-5 shadow-[0_24px_70px_rgba(56,31,112,0.2)]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#101b3b]">Tambah Link</h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-md px-2 py-1 text-sm font-semibold text-[#5a5470] hover:bg-[#f4f1fb]">
                X
              </button>
            </div>

            <form className="mt-4 space-y-3" onSubmit={handleAddLink}>
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#1b1a24]">
                  Judul
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: TikTok"
                  className="w-full rounded-xl border border-[#c8c1d8] bg-white px-3 py-2.5 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#1b1a24]">
                  URL
                </label>
                <input
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://contoh.com"
                  className="w-full rounded-xl border border-[#c8c1d8] bg-white px-3 py-2.5 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-[#d6cfee] px-4 py-2 text-sm font-semibold text-[#321c7e] hover:bg-[#f7f4fd]">
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#7026df] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5c1ec0]">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;

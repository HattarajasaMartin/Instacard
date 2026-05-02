import React from "react";
import { useNavigate } from "react-router-dom";

const inputClass =
  "w-full rounded-xl border border-[#c8c1d8] bg-white py-3 px-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40";

const AddLink: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Link saved");
    navigate("/dashboard");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[760px] flex-col justify-center py-2 sm:min-h-[calc(100vh-4rem)]">
      <h1 className="text-center text-3xl font-extrabold tracking-tight text-[#101b3b] sm:text-4xl">
        Form Tambah Link
      </h1>
      <p className="mt-2 text-center text-base text-[#4f4a59]">
        Tambahkan link baru ke halaman utama kamu.
      </p>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#d7d0e7] bg-white px-6 pb-6 pt-5 shadow-[0_18px_40px_rgba(64,28,125,0.08)] sm:px-8 sm:pb-7">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#5e1fc6] via-[#3648b7] to-[#0f9f7e]" />

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Judul Link
            </label>
            <input type="text" placeholder="Contoh: Portfolio" className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">URL</label>
            <input type="url" placeholder="https://contoh.com" className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#1b1a24]">
              Deskripsi
            </label>
            <textarea
              rows={3}
              placeholder="Deskripsi singkat link..."
              className="w-full resize-none rounded-xl border border-[#c8c1d8] bg-white py-3 px-4 text-sm text-[#2f2b3a] placeholder:text-[#afa7be] focus:border-[#6430c9] focus:outline-none focus:ring-2 focus:ring-[#a487dd]/40"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="h-12 rounded-xl border border-[#c8c1d8] bg-white px-6 text-sm font-semibold text-[#2f1887] transition hover:bg-[#f5f2fc] sm:text-base">
              Batal
            </button>
            <button
              type="submit"
              className="h-12 rounded-xl bg-[#4a149d] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(74,20,157,0.35)] transition hover:bg-[#3e1087] sm:text-base">
              Simpan Link
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddLink;

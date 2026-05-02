import React from "react";

const links = [
  { id: 1, title: "WhatsApp", url: "https://wa.me/6281234567890" },
  { id: 2, title: "Instagram", url: "https://instagram.com/username" },
  { id: 3, title: "Portfolio", url: "https://example.com/portfolio" },
];

const Preview: React.FC = () => {
  return (
    <section className="mx-auto flex min-h-screen w-full items-center justify-center bg-[radial-gradient(circle_at_90%_100%,#dcf5f0,transparent_40%),radial-gradient(circle_at_10%_10%,#f2ecff,transparent_40%)] px-4 py-8">
      <div className="w-full max-w-[360px] rounded-[28px] border border-[#ddd5ef] bg-white p-6 shadow-[0_20px_50px_rgba(54,37,106,0.16)]">
        <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-r from-[#5f21c7] to-[#05aa82]" />
        <h1 className="mt-4 text-center text-2xl font-bold text-[#16172a]">username</h1>
        <p className="mt-1 text-center text-sm text-[#605b6f]">No.10 | XI</p>

        <div className="mt-6 space-y-3">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-[#dbd4ec] bg-[#faf8ff] px-4 py-3 text-center text-sm font-semibold text-[#262249] transition hover:bg-[#f1ebff]">
              {link.title}
            </a>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#8e86a1]">Powered by InstaCard</p>
      </div>
    </section>
  );
};

export default Preview;

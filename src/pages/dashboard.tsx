import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { profileService, ProfileData } from "../services/profileService";

// UI Icons (Lucide-like style using SVG)
const IconAdd = () => <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>;
const IconChart = () => <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>;
const IconTrash = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>;

const THEMES = [
  { id: "default", name: "Default Violet", bg: "bg-gradient-to-tr from-[#f2ecff] to-[#dcf5f0]" },
  { id: "dark", name: "Midnight Dark", bg: "bg-slate-900 text-white" },
  { id: "sunset", name: "Warm Sunset", bg: "bg-gradient-to-tr from-orange-100 to-amber-200" },
  { id: "forest", name: "Emerald Forest", bg: "bg-gradient-to-tr from-emerald-50 to-teal-100" },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"links" | "design" | "insights">("links");
  
  // State Profile
  const [username, setUsername] = useState("adhyitahirasawa");
  const [headline, setHeadline] = useState("No.10 | XI");
  const [bio, setBio] = useState("Bergabung dengan adhyitahirasawa di InstaCard.");
  const [selectedTheme, setSelectedTheme] = useState("default");
  const [customColor, setCustomColor] = useState("#7026df");

  // State Links
  const [links, setLinks] = useState([
    { id: 1, title: "WhatsApp", url: "https://wa.me/6281234567890", active: true, clicks: 0 },
    { id: 2, title: "Instagram", url: "https://instagram.com/adhyita_amanda/", active: true, clicks: 0 },
  ]);

  // State Modals & Form
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");

  const handleSave = async () => {
    const payload: ProfileData = { username, headline, bio, theme: selectedTheme, customColor, links };
    await profileService.saveProfile(payload);
    alert("Profile & Design tersimpan!");
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;

    const newEntry = {
      id: Date.now(),
      title: newTitle,
      url: newUrl.startsWith("http") ? newUrl : `https://${newUrl}`,
      active: true,
      clicks: 0
    };

    setLinks([newEntry, ...links]);
    setNewTitle("");
    setNewUrl("");
    setIsAddModalOpen(false);
  };

  const deleteLink = (id: number) => setLinks(links.filter(l => l.id !== id));

  const [draggedLinkId, setDraggedLinkId] = useState<number | null>(null);
  const [dragOverLinkId, setDragOverLinkId] = useState<number | null>(null);

  const handleReorder = (fromId: number, toId: number) => {
    if (fromId === toId) return;
    setLinks((prevLinks) => {
      const fromIndex = prevLinks.findIndex((l) => l.id === fromId);
      const toIndex = prevLinks.findIndex((l) => l.id === toId);
      if (fromIndex === -1 || toIndex === -1) return prevLinks;
      const updated = [...prevLinks];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated;
    });
  };

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, id: number) => {
    setDraggedLinkId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id.toString());
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>, id: number) => {
    e.preventDefault();
    if (draggedLinkId === null || draggedLinkId === id) return;
    setDragOverLinkId(id);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>, id: number) => {
    e.preventDefault();
    if (draggedLinkId === null) return;
    handleReorder(draggedLinkId, id);
    setDraggedLinkId(null);
    setDragOverLinkId(null);
  };

  const onDragLeave = (id: number) => {
    if (dragOverLinkId === id) setDragOverLinkId(null);
  };

  const toggleLinkActive = (id: number) => {
    setLinks(links.map(l => l.id === id ? { ...l, active: !l.active } : l));
  };

  return (
    <div className="flex h-screen bg-white">
      
      {/* 1. LEFT SIDEBAR */}
      <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#7026df] rounded-lg" />
            <span className="font-bold text-xl tracking-tight">InstaCard</span>
          </div>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab("links")}
              className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition ${activeTab === "links" ? "bg-slate-100 text-[#7026df]" : "text-slate-500 hover:bg-slate-50"}`}
            >
              Links
            </button>
            <button 
              onClick={() => setActiveTab("design")}
              className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition ${activeTab === "design" ? "bg-slate-100 text-[#7026df]" : "text-slate-500 hover:bg-slate-50"}`}
            >
              Design
            </button>
            <button className="w-full flex items-center px-4 py-3 text-sm font-semibold text-slate-400 cursor-not-allowed">
              Insights
            </button>
            <button className="w-full flex items-center px-4 py-3 text-sm font-semibold text-slate-400 cursor-not-allowed">
              Settings
            </button>
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-100">
          <button onClick={() => navigate("/login")} className="text-sm font-medium text-slate-500 hover:text-red-500">Logout</button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50/50">
        
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="text-sm font-medium text-slate-500">
            Preview: <span className="text-slate-800 font-bold underline cursor-pointer">instacard.me/{username}</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowQR(!showQR)} className="text-sm font-bold text-slate-700 bg-slate-100 px-4 py-2 rounded-full hover:bg-slate-200">Share / QR</button>
            <button onClick={handleSave} className="text-sm font-bold text-white bg-[#7026df] px-6 py-2 rounded-full hover:bg-[#5c1ec0] shadow-sm">Publish</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto space-y-8">
            
            {activeTab === "links" ? (
              <section className="space-y-6">
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-teal-400" />
                  <div>
                    <h3 className="font-bold text-lg">@{username}</h3>
                    <p className="text-sm text-slate-500">{headline}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="w-full py-4 bg-[#7026df] text-white font-bold rounded-full flex items-center justify-center shadow-lg hover:scale-[1.01] transition transform"
                >
                  <IconAdd /> Add Link
                </button>

                <div className="space-y-4">
                  {links.map((link) => (
                    <div
                      key={link.id}
                      draggable
                      onDragStart={(e) => onDragStart(e, link.id)}
                      onDragOver={(e) => onDragOver(e, link.id)}
                      onDragLeave={() => onDragLeave(link.id)}
                      onDrop={(e) => onDrop(e, link.id)}
                      className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group ${dragOverLinkId === link.id ? "ring-2 ring-[#7026df]/50" : ""}`}
                    >
                      <div className="p-5 flex gap-4">
                        <div className="flex-shrink-0 cursor-grab text-slate-300">⋮⋮</div>
                        <div className="flex-1">
                          <input 
                            className="block w-full font-bold text-slate-800 mb-1 focus:outline-none" 
                            value={link.title}
                            onChange={(e) => setLinks(links.map(l => l.id === link.id ? {...l, title: e.target.value} : l))}
                          />
                          <input 
                            className="block w-full text-sm text-slate-400 focus:outline-none" 
                            value={link.url}
                            onChange={(e) => setLinks(links.map(l => l.id === link.id ? {...l, url: e.target.value} : l))}
                          />
                          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <span className="flex items-center text-emerald-500"><IconChart /> {link.clicks} Clicks</span>
                            <button onClick={() => deleteLink(link.id)} className="hover:text-red-500 transition-colors"><IconTrash /></button>
                          </div>
                        </div>
                        <div className="flex flex-col justify-between items-end">
                           <div 
                             onClick={() => toggleLinkActive(link.id)}
                             className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${link.active ? 'bg-emerald-500' : 'bg-slate-300'}`}
                           >
                              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-all ${link.active ? 'right-1' : 'left-1'}`} />
                           </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <section className="space-y-8 animate-in fade-in duration-300">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold mb-6">Profile Info</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-400">Username</label>
                      <input value={username} onChange={e => setUsername(e.target.value)} className="mt-1 w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:border-[#7026df] outline-none" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-400">Bio Headline</label>
                      <input value={headline} onChange={e => setHeadline(e.target.value)} className="mt-1 w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:border-[#7026df] outline-none" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-400">Bio Description</label>
                      <textarea rows={3} value={bio} onChange={e => setBio(e.target.value)} className="mt-1 w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:border-[#7026df] outline-none" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold mb-2">Appearance</h2>
                  <p className="text-slate-400 text-sm mb-6">Pilih tema yang sesuai dengan karaktermu.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {THEMES.map((theme) => (
                      <div 
                        key={theme.id}
                        onClick={() => setSelectedTheme(theme.id)}
                        className={`cursor-pointer rounded-2xl border-2 p-1 transition ${selectedTheme === theme.id ? "border-[#7026df] scale-[1.02]" : "border-transparent"}`}
                      >
                        <div className={`h-24 rounded-xl ${theme.bg} flex items-center justify-center font-bold text-xs`}>
                          {theme.name}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                     <h3 className="font-bold text-sm mb-3">Custom Button Color</h3>
                     <input type="color" value={customColor} onChange={e => setCustomColor(e.target.value)} className="h-12 w-full rounded-xl cursor-pointer" />
                  </div>
                </div>
              </section>
            )}

            {showQR && (
              <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-3xl border-2 border-[#7026df] animate-bounce-short">
                <QRCodeSVG value={`https://instacard.me/${username}`} size={180} />
                <p className="font-mono text-sm">instacard.me/{username}</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 3. RIGHT PERSISTENT PREVIEW */}
      <aside className="w-[440px] flex-shrink-0 bg-white border-l border-slate-200 flex flex-col items-center justify-center p-8">
        <div className="relative w-[300px] h-[600px] bg-slate-800 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
          <div className={`h-full w-full overflow-y-auto flex flex-col p-6 ${THEMES.find(t => t.id === selectedTheme)?.bg}`}>
            <div className="flex-1 text-center">
              <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 border-2 border-white shadow-lg mt-4" />
              <h2 className="mt-4 text-xl font-bold">{username}</h2>
              <p className="text-xs opacity-70 mb-2">{headline}</p>
              <p className="text-[10px] opacity-60 px-4 mb-6 leading-relaxed">{bio}</p>

              <div className="space-y-3">
                {links.filter(l => l.active).map(link => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: customColor }}
                    className="block w-full py-3 px-4 rounded-xl text-white text-xs font-bold shadow-md animate-in slide-in-from-bottom-2 no-underline"
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-8 text-center text-[10px] font-bold opacity-30 tracking-widest uppercase">
              InstaCard
            </div>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl" />
        </div>
        <p className="mt-6 text-slate-400 text-xs font-semibold">Your changes are live instantly</p>
      </aside>

      {/* MODAL ADD LINK */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <form onSubmit={handleAddLink} className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-bold mb-6">Create New Link</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Title</label>
                <input 
                  autoFocus
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. My Website" 
                  className="mt-1 w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:border-[#7026df] outline-none" 
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">URL</label>
                <input 
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="e.g. google.com" 
                  className="mt-1 w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:border-[#7026df] outline-none" 
                  required
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button 
                type="button" 
                onClick={() => setIsAddModalOpen(false)}
                className="flex-1 py-3 text-sm font-bold text-slate-500 bg-slate-100 rounded-xl hover:bg-slate-200"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 py-3 text-sm font-bold text-white bg-[#7026df] rounded-xl hover:bg-[#5c1ec0]"
              >
                Add Link
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
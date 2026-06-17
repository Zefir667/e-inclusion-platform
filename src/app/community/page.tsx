"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

interface Reply {
  id: string;
  author: string;
  author_role?: string;
  content: string;
  created_at: string;
  is_ai?: boolean;
}

interface Post {
  id: string;
  author: string;
  author_role: string;
  title: string;
  content: string;
  created_at: string;
  replies: Reply[];
}

export default function CommunityPage() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "my">("all");
  const [role, setRole] = useState<string>("student");
  const [userName, setUserName] = useState<string>(t("communityPage.roles.guest"));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  
  // State for handling replies
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  const supabase = createClient();

  // Function to format timestamp
  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(t("profilePage.localeCode") || "ru-RU", { hour: '2-digit', minute:'2-digit', day: 'numeric', month: 'short' });
  };

  // Function to translate role
  const formatRole = (role?: string) => {
    switch (role) {
      case 'student': return t("communityPage.roles.student");
      case 'parent': return t("communityPage.roles.parent");
      case 'specialist': return t("communityPage.roles.specialist");
      case 'ai': return t("communityPage.roles.ai");
      default: return t("communityPage.roles.user");
    }
  };

  const fetchPosts = async () => {
    setIsLoading(true);
    // Fetch posts
    const { data: postsData, error: postsError } = await supabase
      .from('forum_posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (postsError) {
      console.error(postsError);
      setIsLoading(false);
      return;
    }

    // Fetch replies
    const { data: repliesData, error: repliesError } = await supabase
      .from('forum_replies')
      .select('*')
      .order('created_at', { ascending: true });

    if (repliesError) {
      console.error(repliesError);
    }

    // Combine
    const formattedPosts: Post[] = (postsData || []).map(p => ({
      id: p.id,
      author: p.author,
      author_role: p.author_role,
      title: p.title,
      content: p.content,
      created_at: p.created_at,
      replies: (repliesData || []).filter(r => r.post_id === p.id).map(r => ({
        id: r.id,
        author: r.author,
        author_role: r.author_role,
        content: r.content,
        created_at: r.created_at,
        is_ai: r.is_ai
      }))
    }));

    setPosts(formattedPosts);
    setIsLoading(false);
  };

  const loadUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      if (user.user_metadata?.full_name) {
        setUserName(user.user_metadata.full_name);
        return;
      }
      
      const { data: profile } = await supabase
        .from('users')
        .select('full_name')
        .eq('id', user.id)
        .single();
      if (profile?.full_name) {
        setUserName(profile.full_name);
      } else {
        setUserName(t("communityPage.roles.user"));
      }
    } else {
      setUserName(t("communityPage.roles.guest"));
    }
  };

  useEffect(() => {
    // Restore role
    const savedRole = localStorage.getItem("einclusion_role");
    if (savedRole) {
      setRole(savedRole);
    }
    
    loadUser();
    fetchPosts();

    // Set up real-time subscription
    const channel = supabase.channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'forum_posts' },
        () => fetchPosts()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'forum_replies' },
        () => fetchPosts()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [t]);

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const { error } = await supabase
      .from('forum_posts')
      .insert({
        title: newTitle,
        content: newContent,
        author: userName,
        author_role: role
      });

    if (!error) {
      setIsModalOpen(false);
      setNewTitle("");
      setNewContent("");
      fetchPosts();
    } else {
      console.error(error);
    }
  };

  const handleReply = async (postId: string) => {
    const text = replyText[postId];
    if (!text || !text.trim()) return;

    const { error } = await supabase
      .from('forum_replies')
      .insert({
        post_id: postId,
        content: text,
        author: userName,
        author_role: role
      });

    if (!error) {
      setReplyText({ ...replyText, [postId]: "" });
      fetchPosts();
    } else {
      console.error(error);
    }
  };

  // Filter posts based on active tab
  const displayedPosts = activeTab === "all" ? posts : posts.filter(p => p.author === userName);

  return (
    <div className="py-12 px-4 md:px-8 max-w-5xl mx-auto flex flex-col gap-10 animate-fade-in-up min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--foreground)] tracking-tight">
          {t("communityPage.title")} <span className="text-[var(--primary)]">{t("communityPage.titleHighlight")}</span>
        </h1>
        <p className="text-lg font-bold text-[var(--muted-fg)]">
          {t("communityPage.subtitle")}
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center bg-[var(--card)] p-4 rounded-3xl border-2 border-[var(--border-color)] shadow-sm flex-wrap gap-4">
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab("all")}
            className={`px-6 py-2 rounded-xl font-bold transition-colors ${activeTab === "all" ? 'bg-[var(--primary)] text-white' : 'bg-[var(--background)] text-[var(--muted-fg)] hover:bg-[var(--muted)]'}`}
          >
            {t("communityPage.tabs.all")}
          </button>
          <button 
            onClick={() => setActiveTab("my")}
            className={`px-6 py-2 rounded-xl font-bold transition-colors ${activeTab === "my" ? 'bg-[var(--primary)] text-white' : 'bg-[var(--background)] text-[var(--muted-fg)] hover:bg-[var(--muted)]'}`}
          >
            {t("communityPage.tabs.my")}
          </button>
        </div>
        
        <button onClick={() => setIsModalOpen(true)} className="btn-3d-primary px-6 py-2">
          {t("communityPage.askBtn")}
        </button>
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-6">
        {isLoading ? (
          <div className="text-center py-10 animate-pulse text-[var(--muted-fg)] font-bold text-lg border-2 border-dashed border-[var(--border-color)] rounded-3xl">
            {t("communityPage.loading")}
          </div>
        ) : displayedPosts.length === 0 ? (
          <div className="text-center py-10 text-[var(--muted-fg)] font-bold text-lg border-2 border-dashed border-[var(--border-color)] rounded-3xl">
            {t("communityPage.empty")}
          </div>
        ) : (
          displayedPosts.map(post => (
            <div key={post.id} className="bg-[var(--card)] border-4 border-[var(--border-color)] rounded-[2rem] p-6 shadow-sm flex flex-col gap-6 transition-all hover:border-[var(--primary)]/50">
              {/* Question */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl shrink-0">
                  {post.author === userName ? "🧑" : "👩"}
                </div>
                <div className="flex flex-col w-full">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-[var(--foreground)]">{post.author}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted-fg)] bg-[var(--muted)] px-2 py-0.5 rounded-md border border-[var(--border-color)]">
                      {formatRole(post.author_role)}
                    </span>
                    <span className="text-xs text-[var(--muted-fg)] font-bold ml-auto">{formatTime(post.created_at)}</span>
                  </div>
                  <h3 className="text-xl font-black text-[var(--foreground)] mt-2">{post.title}</h3>
                  <p className="text-sm font-semibold text-[var(--muted-fg)] mt-1">{post.content}</p>
                </div>
              </div>

              {/* Replies */}
              {post.replies.map(reply => (
                <div key={reply.id} className={`ml-8 md:ml-16 rounded-2xl p-5 relative border-2 ${reply.is_ai ? 'bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 border-[var(--primary)]/30' : 'bg-[var(--muted)] border-[var(--border-color)]'}`}>
                  {reply.is_ai && (
                    <div className="absolute -left-6 top-6 w-12 h-12 bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] rounded-xl flex items-center justify-center shadow-lg border-2 border-white">
                      <span className="text-white font-black text-xl">🤖</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`font-extrabold ${reply.is_ai ? 'text-[var(--primary)]' : 'text-[var(--foreground)]'}`}>{reply.author}</span>
                    {!reply.is_ai && (
                      <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted-fg)] bg-[var(--background)] px-2 py-0.5 rounded-md border border-[var(--border-color)] shadow-sm">
                        {formatRole(reply.author_role)}
                      </span>
                    )}
                    <span className="text-xs text-[var(--muted-fg)] font-bold ml-auto">{formatTime(reply.created_at)}</span>
                    {reply.is_ai && (
                      <span className="text-[10px] bg-[var(--primary)] text-white px-2 py-0.5 rounded-full font-black uppercase tracking-wider ml-2">{t("communityPage.aiAnswer")}</span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-[var(--foreground)] leading-relaxed">
                    {reply.content}
                  </p>
                </div>
              ))}

              {/* Reply Box (Only for Adults/Specialists) */}
              {(role === "parent" || role === "specialist") && (
                <div className="ml-8 md:ml-16 mt-2 flex items-start gap-3">
                  <textarea 
                    placeholder={t("communityPage.replyPlaceholder")}
                    className="w-full bg-[var(--background)] border-2 border-[var(--border-color)] rounded-xl p-3 text-sm font-semibold focus:outline-none focus:border-[var(--primary)] resize-none"
                    rows={2}
                    value={replyText[post.id] || ""}
                    onChange={(e) => setReplyText({...replyText, [post.id]: e.target.value})}
                  />
                  <button 
                    onClick={() => handleReply(post.id)}
                    className="btn-3d-secondary px-4 py-2 shrink-0 h-full"
                  >
                    {t("communityPage.replyBtn")}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modal: Ask Question */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100] animate-fade-in">
          <div className="bg-[var(--card)] w-full max-w-lg rounded-[2rem] p-8 border-4 border-[var(--border-color)] shadow-2xl">
            <h2 className="text-2xl font-black text-[var(--foreground)] mb-6">{t("communityPage.modalTitle")}</h2>
            <form onSubmit={handleAskQuestion} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-extrabold text-[var(--foreground)] text-sm">{t("communityPage.formTitleLabel")}</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t("communityPage.formTitlePlaceholder")}
                  className="w-full bg-[var(--background)] border-2 border-[var(--border-color)] rounded-xl p-3 font-semibold focus:outline-none focus:border-[var(--primary)]"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-extrabold text-[var(--foreground)] text-sm">{t("communityPage.formContentLabel")}</label>
                <textarea 
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={t("communityPage.formContentPlaceholder")}
                  className="w-full bg-[var(--background)] border-2 border-[var(--border-color)] rounded-xl p-3 font-semibold focus:outline-none focus:border-[var(--primary)] resize-none"
                  rows={4}
                  required
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-xl font-bold text-[var(--muted-fg)] hover:bg-[var(--muted)] transition-colors"
                >
                  {t("communityPage.cancel")}
                </button>
                <button type="submit" className="btn-3d-primary px-8 py-3">{t("communityPage.publish")}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

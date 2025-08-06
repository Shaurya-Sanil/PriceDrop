"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function SiteLikeFooter() {
  const [likeCount, setLikeCount] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setLiked(!!localStorage.getItem("siteLiked"));
    }
    fetch("/api/site-like")
      .then((res) => res.json())
      .then((data) => setLikeCount(data.likeCount));
  }, []);

  const handleLike = async () => {
    if (liked) return;
    const res = await fetch("/api/site-like", { method: "POST" });
    const data = await res.json();
    setLikeCount(data.likeCount);
    setLiked(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("siteLiked", "1");
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2 bg-gradient-to-t from-pink-50 to-white rounded-t-2xl shadow-lg py-6 mt-8">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-gray-700 font-semibold text-lg">
          Made by{" "}
          <Link 
            href="https://shauryasanil.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline transition-colors"
          >
            Shaurya Sanil
          </Link>
        </span>
      </div>
      <button
        className={`flex items-center gap-2 px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-600 transition text-white font-semibold shadow-md mt-2 ${liked ? 'opacity-60 cursor-not-allowed' : ''}`}
        onClick={handleLike}
        disabled={liked}
      >
        <span className="text-xl">❤️</span>
        {liked ? "Thanks for liking!" : "Like this website"} ({likeCount})
      </button>
    </div>
  );
}
"use client";
import { useEffect, useState } from "react";
import { me } from "@/lib/api";
import { getToken } from "@/lib/auth";

export function useUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = getToken();
    if (!t) { setLoading(false); return; }
    me().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  return { user, loading };
}

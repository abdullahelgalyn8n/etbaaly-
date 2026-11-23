"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface DashboardNavButtonProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Navigates authenticated/portal users to /dashboard/ on click without emitting
 * a crawlable <a href="/dashboard/"> that conflicts with robots.txt Disallow.
 * If unauthenticated, directs user safely to login with redirect parameter.
 */
export default function DashboardNavButton({
  className = "",
  children,
}: DashboardNavButtonProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleClick = () => {
    if (isAuthenticated) {
      router.push("/dashboard/");
    } else {
      router.push("/login/?redirect=/dashboard/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}

"use client";
import { useState } from "react";
import { db } from "../lib/db/db";
import { useRouter } from "next/navigation";
import { SettingsModal } from "./settings-modal";

export const ProfileButton = () => {
  const user = db.useUser();
  const router = useRouter();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Get user's profile - defer query until user is available
  const profiles = db.useQuery(
    user.id
      ? {
          profiles: {
            $user: {
              $: {
                where: {
                  id: user.id,
                },
              },
            },
          },
        }
      : null
  );
  const userProfile = profiles.data?.profiles?.[0];
  const displayName =
    userProfile?.name || (user.isGuest ? "Guest" : user.email);

  return (
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="avatar avatar-placeholder">
          <div className="bg-neutral text-neutral-content w-10 rounded-full">
            <span className="text-xs">
              {user.isGuest ? "G" : user.email?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
      >
        <li className="menu-title">
          <span>Hello {displayName}</span>
        </li>
        <li>
          <button onClick={() => setIsSettingsOpen(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>Settings</span>
          </button>
        </li>
        <li>
          <button
            onClick={() =>
              db.auth.signOut().then(() => {
                router.replace("/");
              })
            }
            className="text-error"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Sign out</span>
          </button>
        </li>
      </ul>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentName={userProfile?.name}
      />
    </div>
  );
};

"use client";
import { ProfileButton } from "@/app/components/profile-button";
import { db } from "@/app/lib/db/db";

export default function Page() {
  return (
    <div>
      <p>Dashboard</p>
      <db.SignedIn>
        <ProfileButton />
      </db.SignedIn>
    </div>
  );
}

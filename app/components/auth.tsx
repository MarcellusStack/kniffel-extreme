"use client";
import React, { useEffect, useState } from "react";
import { db } from "../lib/db/db";
import {
  useAuth,
  SignedIn as ClerkSignedIn,
  SignedOut as ClerkSignedOut,
  SignIn,
} from "@clerk/clerk-react";
import { SignUp } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { PublicNavbar } from "@/components/public-navbar";

export const Auth = () => {
  return (
    <>
      <db.SignedIn>
        <SignedIn />
      </db.SignedIn>
      <db.SignedOut>
        <SignedOut />
      </db.SignedOut>
    </>
  );
};

export const SignedIn = () => {
  const user = db.useUser();
  const router = useRouter();
  return (
    <main className="min-h-screen w-full font-sans bg-base-100">
      {/* Navbar */}

      <div className="hero min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h1 className="card-title text-3xl font-bold text-primary justify-center">
                  Welcome back!
                </h1>
                <p className="text-lg">
                  Hello{" "}
                  <span className="font-semibold text-secondary">
                    {user.isGuest ? "Guest" : user.email}
                  </span>
                  ! you are already signed in.
                </p>
                <div className="card-actions justify-center mt-6 flex flex-col items-center ">
                  <button
                    onClick={() => {
                      router.replace("/dashboard");
                    }}
                    className="btn btn-outline btn-error w-full"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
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
                    Go to dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export const SignedOut = () => {
  const router = useRouter();
  return (
    <main className="min-h-screen w-full font-sans bg-base-100">
      <div className="hero min-h-screen">
        <div className="hero-content text-center">
          <div className="w-full max-w-lg">
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h1 className="card-title text-3xl font-bold text-primary justify-center">
                  Sign in to play
                </h1>
                <p className="text-base-content/70 mb-6">
                  Ready to roll the dice? Choose how you'd like to get started.
                </p>

                {/* Guest sign-in option moved to top for better UX */}
                <div className="card-actions justify-center mb-6">
                  <button
                    onClick={() =>
                      db.auth.signInAsGuest().then(() => {
                        router.replace("/dashboard");
                      })
                    }
                    className="btn btn-primary btn-lg w-full"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                      />
                    </svg>
                    Try as Guest (No signup required)
                  </button>
                </div>
                <div className="alert alert-info">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="stroke-current shrink-0 w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <div>
                    <div className="font-semibold">Upgrade anytime!</div>
                    <div className="text-sm">
                      You can later upgrade to a full account for free to save
                      your progress, view detailed stats, and unlock premium
                      features.
                    </div>
                  </div>
                </div>

                <div className="divider">Or create an account</div>

                {/* Improved tabs with 450px max width for Clerk components */}
                <div className="tabs tabs-lift w-full">
                  <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label="Sign in"
                  />
                  <div className="tab-content bg-base-200 border-base-300 p-4 w-full">
                    <div className="w-full max-w-[450px] mx-auto">
                      <SignIn />
                    </div>
                  </div>

                  <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label="Sign up"
                    defaultChecked
                  />
                  <div className="tab-content bg-base-200 border-base-300 p-4 w-full">
                    <div className="w-full max-w-[450px] mx-auto">
                      <SignUp />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export const Upgrade = () => {
  const [showModal, setShowModal] = useState(false);

  const handleUpgrade = () => {
    // TODO: Implement actual upgrade logic
    console.log("Upgrading to full account...");
    setShowModal(false);
  };

  return (
    <>
      <button
        className="btn btn-filled btn-success mb-4 w-full"
        onClick={() => setShowModal(true)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
        Upgrade to Full Account
      </button>

      {/* Modal */}
      <dialog className={`modal ${showModal ? "modal-open" : ""}`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg text-primary mb-4">
            Upgrade to Full Account
          </h3>

          <div className="space-y-4">
            <div className="alert alert-info">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-current shrink-0 w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <div>
                <div className="font-semibold">It's completely free!</div>
                <div className="text-sm">
                  Create a full account to unlock all features at no cost.
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-base-content">
                What you'll get:
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Save your game progress permanently</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>View detailed statistics and achievements</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Access premium game modes</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Sync across multiple devices</span>
                </li>
              </ul>
            </div>
          </div>
          <ClerkSignedOut>
            <div className="w-full max-w-[450px] mx-auto">
              <SignUp />
            </div>
          </ClerkSignedOut>
          <ClerkSignedIn>
            <div className="text-center">
              <p className="text-success font-semibold mb-4">
                ✅ You're already signed in! You can now enjoy all premium
                features.
              </p>
            </div>
          </ClerkSignedIn>
          <div className="modal-action">
            <button
              className="btn btn-outline"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>

            <button className="btn btn-success" onClick={handleUpgrade}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Upgrade Now
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button onClick={() => setShowModal(false)}>close</button>
        </form>
      </dialog>
    </>
  );
};

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { db } from "../lib/db/db";
import { id } from "@instantdb/react";

const profileSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be less than 50 characters"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentName?: string;
}

export const SettingsModal = ({
  isOpen,
  onClose,
  currentName = "",
}: SettingsModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const user = db.useUser();

  // Defer query until user is available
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
  const profileName = userProfile?.name || currentName;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profileName,
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    if (!user.id) return;

    setIsLoading(true);
    try {
      if (userProfile) {
        // Update existing profile
        db.transact([
          db.tx.profiles[userProfile.id].update({
            name: data.name,
          }),
        ]);
      } else {
        // Create new profile and link to user
        const profileId = id();
        db.transact([
          db.tx.profiles[profileId]
            .update({
              name: data.name,
            })
            .link({ $user: user.id }),
        ]);
      }
      onClose();
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">Settings</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label" htmlFor="name">
              <span className="label-text">Display Name</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              className={`input input-bordered w-full ${
                errors.name ? "input-error" : ""
              }`}
              {...register("name")}
            />
            {errors.name && (
              <label className="label">
                <span className="label-text-alt text-error">
                  {errors.name.message}
                </span>
              </label>
            )}
          </div>

          <div className="modal-action">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={handleClose}></div>
    </div>
  );
};

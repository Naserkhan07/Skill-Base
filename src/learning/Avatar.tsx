import { useRef } from "react";
import { cn } from "../utils/cn";

const avatarSize = 320;

export function fileToAvatarDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Choose an image file such as PNG, JPG or WebP."));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error("That image is larger than 8 MB. Pick a smaller file."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("That image could not be read."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("That image could not be decoded."));
      image.onload = () => {
        const scale = Math.min(1, avatarSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("This browser cannot process the image."));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const palette = ["#2f8292", "#c9712f", "#7a5ea8", "#2f8f5c", "#b8452f", "#3f6bb0"];

export function colorForName(name: string): string {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) hash = (hash + name.charCodeAt(index)) % 997;
  return palette[hash % palette.length];
}

export default function Avatar({
  name,
  avatar,
  size = "md",
  className,
}: {
  name: string;
  avatar?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  if (avatar) {
    return <img className={cn("avatar", `avatar-${size}`, className)} src={avatar} alt={`${name} profile picture`} />;
  }
  return (
    <span
      className={cn("avatar avatar-initials", `avatar-${size}`, className)}
      style={{ backgroundColor: colorForName(name) }}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );
}

export function AvatarUploadButton({
  onPicked,
  className,
  label = "Upload picture",
}: {
  onPicked: (file: File) => void | Promise<void>;
  className?: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void onPicked(file);
        }}
      />
      <button type="button" className={className} onClick={() => inputRef.current?.click()}>
        {label}
      </button>
    </>
  );
}

import { profile } from "../../data/content";

type AvatarProps = {
  className?: string;
  ring?: boolean;
};

/**
 * Profile photo slot. Set `profile.photo` in content.ts to "/images/profile.jpg"
 * once the photo file exists in public/images — the monogram is only a fallback.
 */
export function Avatar({ className = "", ring = true }: AvatarProps) {
  const { photo, monogram } = profile;

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#0A66C2] via-[#0B5AA8] to-[#08325E] font-display font-semibold text-white shadow-[0_10px_28px_-14px_rgba(10,102,194,0.9)] ${
        ring ? "ring-2 ring-mint/35 ring-offset-2 ring-offset-base" : "ring-1 ring-white/15"
      } ${className}`}
    >
      {photo ? (
        <img
          src={photo}
          alt="Abdelrahman Mohamed Attia — profile photo"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden>{monogram}</span>
      )}
    </span>
  );
}

import { OWNER_META, ownerInitial } from "@/lib/calculations";
import type { Owner } from "@/lib/types";

/** Ronde gekleurde bubbel met de initiaal van de eigenaar. */
export default function OwnerAvatar({
  owner,
  size = 20,
  ring = false,
}: {
  owner: Exclude<Owner, null>;
  size?: number;
  ring?: boolean;
}) {
  const meta = OWNER_META[owner];
  return (
    <span
      title={meta.label}
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.46,
        color: meta.color,
        backgroundColor: `${meta.color}26`,
        boxShadow: ring
          ? `0 0 0 2px var(--color-card), inset 0 0 0 1px ${meta.color}55`
          : `inset 0 0 0 1px ${meta.color}55`,
      }}
    >
      {ownerInitial(owner)}
    </span>
  );
}

import { OWNER_META, ownerInitial } from "@/lib/calculations";
import type { Owner } from "@/lib/types";

/** Ronde gekleurde bubbel met de initiaal van de eigenaar. */
export default function OwnerAvatar({
  owner,
  size = 20,
}: {
  owner: Exclude<Owner, null>;
  size?: number;
}) {
  const meta = OWNER_META[owner];
  return (
    <span
      title={meta.label}
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        color: meta.color,
        backgroundColor: `${meta.color}22`,
        border: `1px solid ${meta.color}55`,
      }}
    >
      {ownerInitial(owner)}
    </span>
  );
}

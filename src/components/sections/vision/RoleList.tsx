/** Large rows that light up on hover. */
export function RoleList({ roles }: { roles: readonly string[] }) {
  return (
    <ul data-reveal-group className="border-t border-line">
      {roles.map((role, index) => (
        <li
          key={role}
          className="group flex items-end justify-between gap-4 border-b border-line py-5"
        >
          <span className="font-display text-title font-semibold text-subtle transition duration-500 ease-expo group-hover:translate-x-3 group-hover:text-cream">
            {role}
          </span>
          <span
            aria-hidden="true"
            className="pb-2 font-display text-xs text-subtle transition-colors group-hover:text-accent"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </li>
      ))}
    </ul>
  );
}

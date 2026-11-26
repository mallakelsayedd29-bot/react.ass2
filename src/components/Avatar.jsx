export default function Avatar({ user, size = 40 }) {
  const style = { width: size, height: size, fontSize: size / 2.5 };

  if (user?.photo) {
    return (
      <img
        src={user.photo}
        alt={user.name}
        style={style}
        className="shrink-0 rounded-full object-cover"
      />
    );
  }

  return (
    <div
      style={style}
      className="flex shrink-0 items-center justify-center rounded-full bg-brand-600 font-semibold uppercase text-white"
    >
      {user?.name?.[0] || "?"}
    </div>
  );
}

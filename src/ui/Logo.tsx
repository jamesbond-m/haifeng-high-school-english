export function Mark({ size = 28 }: { size?: number }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}brand/maple-school-logo.png`}
      width={size}
      height={size}
      alt="极简主义学习空间"
      className="mark"
      style={{ objectFit: "contain" }}
    />
  );
}

export function Logo(_props: { compact?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-text">
        <b>极简主义学习空间</b>
      </span>
    </span>
  );
}

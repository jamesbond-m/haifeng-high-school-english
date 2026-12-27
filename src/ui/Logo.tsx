export function Mark({ size = 28 }: { size?: number }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}brand/maple-school-logo.png`}
      width={size}
      height={size}
      alt="枫叶世界学校课程"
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
        <b>海枫高中英语</b>
      </span>
    </span>
  );
}

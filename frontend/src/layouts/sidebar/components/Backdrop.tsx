// default background
const bg = "/bg.svg";

export default function Backdrop() {
  return (
    <div
      aria-hidden
      style={{ backgroundImage: `url(${bg})` }}
      className="absolute top-0 left-0 size-full max-w-full max-h-full -z-50 opacity-75 pointer-events-none bg-cover bg-center"
    />
  );
}

// Buddy-Rito logo. `size` is the height in pixels.
export default function Mark({ size = 40, big = false }) {
  return (
    <img src={big ? '/logo.png' : '/logo-small.png'} alt="" aria-hidden="true"
      style={{ height: size, width: 'auto' }} className="shrink-0 select-none" draggable={false} />
  );
}

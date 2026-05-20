import { useEffect, useRef } from "react";

export default function AutoScrollImages({
  images = [],
  speed = 0.2, // boleh DESIMAL KECIL
  direction = "left", // left | right
}) {
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const isPaused = useRef(false);
  const position = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const contentWidth = el.scrollWidth / 2;
    const dir = direction === "left" ? 1 : -1;

    position.current = direction === "left" ? 0 : contentWidth;
    el.scrollLeft = position.current;

    const animate = () => {
      if (!isPaused.current) {
        position.current += speed * dir;

        if (position.current >= contentWidth) {
          position.current = 0;
        } else if (position.current <= 0) {
          position.current = contentWidth;
        }

        el.scrollLeft = position.current;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, [images, speed, direction]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      onMouseEnter={() => (isPaused.current = true)}
      onMouseLeave={() => (isPaused.current = false)}
    >
      <div className="flex w-max gap-6">
        {[...images, ...images].map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            draggable={false}
            className="h-44 w-72 select-none rounded-xl object-cover shadow-md"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Original single-line calligraphic SVG path representing handwritten "hello".
 * Stroke progress is driven continuously by `--intro-hello-progress` (0..1) without React re-renders.
 */
export function HelloHandwritingSvg({
  instant = false,
}: Readonly<{
  instant?: boolean;
}>) {
  const strokeDashoffset = instant
    ? 0
    : "calc(1000 * (1 - var(--intro-hello-progress, 0)))";

  return (
    <div className="flex flex-col items-center justify-center">
      <span className="sr-only" lang="en">
        Hello
      </span>
      <svg
        aria-hidden="true"
        className="h-auto w-[min(86vw,460px)] text-text-primary"
        fill="none"
        viewBox="0 0 460 156"
      >
        <path
          d="M 34 108 C 56 88, 84 48, 80 26 C 76 16, 64 22, 62 48 C 60 74, 58 96, 58 114 C 60 90, 74 66, 96 66 C 114 66, 116 84, 114 104 C 112 114, 126 114, 142 100 C 156 88, 176 78, 176 68 C 176 60, 160 60, 150 70 C 138 84, 140 114, 166 114 C 182 114, 196 104, 208 84 C 224 58, 242 30, 236 20 C 230 14, 218 28, 214 62 C 210 94, 214 114, 234 114 C 248 114, 260 104, 272 84 C 288 58, 306 30, 300 20 C 294 14, 282 28, 278 62 C 274 94, 278 114, 298 114 C 314 114, 328 100, 342 80 C 352 66, 372 62, 380 68 C 362 62, 342 78, 344 100 C 346 116, 368 118, 384 104 C 396 92, 394 72, 380 68 C 388 78, 404 84, 426 76"
          pathLength={1000}
          stroke="currentColor"
          strokeDasharray={1000}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={10.5}
        />
      </svg>
    </div>
  );
}

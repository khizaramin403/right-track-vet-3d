/** Rotating circular text badge with a paw in the centre. */
export default function CircleBadge({ text = "Halifax · West Yorkshire · Fully mobile · " }: { text?: string }) {
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-ink text-white shadow-[0_20px_50px_-20px_rgba(11,22,19,.6)] md:h-32 md:w-32">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs><path id="circle-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
        <text fill="currentColor" fontSize="8.2" letterSpacing="1.6" className="uppercase opacity-80">
          <textPath href="#circle-path">{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-mint" fill="currentColor" aria-hidden>
        <circle cx="5.5" cy="10" r="2.2" /><circle cx="9.5" cy="5.5" r="2.2" /><circle cx="14.5" cy="5.5" r="2.2" /><circle cx="18.5" cy="10" r="2.2" />
        <path d="M12 11c-3 0-6 4.5-6 7 0 1.7 1.3 2.5 3 2.5 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.7 0 3-.8 3-2.5 0-2.5-3-7-6-7z" />
      </svg>
    </div>
  );
}

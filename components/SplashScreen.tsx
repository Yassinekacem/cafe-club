import Image from "next/image";
import logo from "@/public/logo.png";
import "./splash.css";

export default function SplashScreen() {
  return (
    <div aria-hidden="true" className="club-splash">
      <div className="club-mark">
        <Image
          src={logo}
          alt=""
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 540px) 76vw, 420px"
        />
        <svg
          viewBox="0 0 420 420"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="3"
        >
          <defs>
            {/* Remove the opaque blue backing while retaining the white and gold ink. */}
            <filter id="splash-ink" colorInterpolationFilters="sRGB">
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.15 0 0 0 -0.06" />
            </filter>
          </defs>
          <g className="club-steam">
            <path pathLength="1" d="M188 40 C202 24 172 16 188 -5" />
            <path pathLength="1" d="M210 40 C229 18 190 8 211 -22" />
            <path pathLength="1" d="M232 40 C246 23 217 13 233 -8" />
          </g>
          <circle cx="341" cy="255" r="10" stroke="var(--club-yellow, #ffd600)" />
        </svg>
      </div>
    </div>
  );
}

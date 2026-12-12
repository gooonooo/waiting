import { useEffect, useState } from 'react';
import { VeyloHeroIllustration } from './components/VeyloHeroIllustration';
import { resolveLaunchRoute } from './utils/routeHelper';

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const routeInfo = resolveLaunchRoute(pathname);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#E8F4FF] via-[#F4FAFF] to-[#FFFFFF] text-[#14284B]">
      {/* Minimal Top Brand Header */}
      <header className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-6 pb-2 flex items-center justify-center lg:justify-start">
        <a
          href="https://veylocrm.com"
          className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#14284B] whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB82E]"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-9 h-9 shrink-0"
            aria-hidden="true"
          >
            <circle
              cx="18"
              cy="19"
              r="14"
              fill="#2B9BFF"
              stroke="#14284B"
              strokeWidth="2.6"
            />
            <ellipse cx="19" cy="23" rx="8.5" ry="7.5" fill="#9AD6FF" />
            <circle cx="14.5" cy="16" r="2.2" fill="#14284B" />
            <circle cx="22.5" cy="16" r="2.2" fill="#14284B" />
            <path
              d="M 16.5 20 L 23.5 21.5 L 17 24.5 Z"
              fill="#FFB82E"
              stroke="#14284B"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span>Veylo CRM</span>
        </a>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex items-center w-full max-w-7xl mx-auto px-6 lg:px-12 py-6 lg:py-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Copy & Primary Action */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Animated Pulsing Launching Soon Badge */}
            <div
              className="anim-badge-pulse inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD257] border-[2.5px] border-[#14284B] text-[#14284B] text-sm font-extrabold tracking-tight mb-5 select-none"
              data-testid="launching-soon-badge"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M14.5 3.5c2.6-.3 4.8.4 6 1.5 1.1 1.2 1.8 3.4 1.5 6-.5 3.6-3.1 7.2-6.6 9.3l-2.8-2.8-3.8 1.1-2.4-2.4 1.1-3.8-2.8-2.8C6.8 6.6 10.4 4 14.5 3.5Z"
                  fill="#FF6B4A"
                  stroke="#14284B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="15" cy="9" r="2" fill="#FFFFFF" stroke="#14284B" strokeWidth="1.5" />
              </svg>
              <span>Launching Soon</span>
            </div>

            {/* Bold Bouncy Cartoon Headline */}
            <h1 className="anim-headline-bounce text-[clamp(2.15rem,3.9vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#14284B] [text-wrap:balance] max-w-xl">
              Veylo CRM App Is{' '}
              <span className="text-[#0D6FD9]">Launching in a Few Days!</span>
            </h1>

            {/* Friendly Subheading */}
            <p className="mt-5 text-[17px] sm:text-lg leading-relaxed font-medium text-[#334E73] max-w-lg">
              Our blue bird crew is wiring up the final switches on your workspace. Stay tuned—we&apos;re almost ready for takeoff!
            </p>

            {/* Optional Contextual Route Note for /live, /login, /signup, or catch-all paths */}
            {routeInfo.destinationNote && (
              <p
                className="mt-3 text-sm font-bold text-[#0D6FD9]"
                data-testid="route-notice"
              >
                {routeInfo.destinationNote}
              </p>
            )}

            {/* Tactile Cartoon-Styled Primary CTA Button */}
            <div className="mt-8">
              <a
                href="https://veylocrm.com"
                className="cartoon-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0D6FD9] hover:bg-[#0B61BF] text-[#FFFFFF] font-extrabold text-base border-[3px] border-[#14284B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB82E] whitespace-nowrap shrink-0"
              >
                <span>← Back to VeyloCRM.com</span>
              </a>
            </div>
          </div>

          {/* Right Animated Cartoon Illustration */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <VeyloHeroIllustration />
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-6 text-center">
        <p className="text-sm font-semibold text-[#476285]">
          © 2026 Veylo CRM <span aria-hidden="true">·</span> Launching Soon{' '}
          <span aria-hidden="true">·</span>{' '}
          <a
            href="mailto:support@veylocrm.com"
            className="text-[#14284B] underline decoration-[#94B8DC] underline-offset-4 hover:text-[#0D6FD9] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB82E]"
          >
            support@veylocrm.com
          </a>
        </p>
      </footer>
    </div>
  );
}

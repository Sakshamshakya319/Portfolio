import { HomepageChapters } from "@/features/identity/components/homepage-chapters";
import { IntroExperienceGate } from "@/features/identity/intro/intro-stage";

export const dynamic = "force-dynamic";

const INTRO_PREPAINT_GUARD_SCRIPT =
  '(function(){try{if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;var t=document.documentElement.getAttribute("data-theme")||localStorage.getItem("lp_theme")||"canvas";if(String(t).toLowerCase()==="focus")return;if(!document.getElementById("lp-intro-prepaint")){var s=document.createElement("style");s.id="lp-intro-prepaint";s.textContent="header,#main-content,footer{opacity:0 !important;pointer-events:none !important;animation:lpPrepaintRescue 0s linear 1.2s forwards;}@keyframes lpPrepaintRescue{to{opacity:1;pointer-events:auto;}}";document.head.appendChild(s);}}catch(e){}})();';

export default function HomePage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_GUARD_SCRIPT }}
        id="lp-intro-prepaint-script"
      />
      <IntroExperienceGate />
      <HomepageChapters />
    </>
  );
}

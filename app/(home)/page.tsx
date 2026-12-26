'use client'
import WhatWeDo from "./_sections/WhatWeDo/WhatWeDo";
import WhatWeDid from "./_sections/WhatWeDid/WhatWeDid";
import TheCompany from "./_sections/TheCompany/TheCompany";
import WhatWeOffer from "./_sections/WhatWeOffer/WhatWeOffer";
import ReachOutToUs from "./_sections/ReachOutToUs/ReachOutToUs";
import HeroSection from "./_sections/Hero/page";

export default function Home() {

  return (
    <div className="w-full">
      {/* {!loaded && <LoadingScreen onComplete={handleComplete} gradientLoaded={gradientLoaded}/>} */}
      <div>
        <div className="flex flex-col">
          <HeroSection />
          <section id="what-we-do">
            <div data-theme="inverted">
              <WhatWeDo />
            </div>
          </section>
          <section id="what-we-did">
          <div data-theme="default">
            <WhatWeDid />
          </div>
          </section>
          <section id="the-company">
          <div data-theme="inverted">
            <TheCompany />
          </div>
          </section>
          <section id="what-we-offer">
          <div data-theme="default">
            <WhatWeOffer />
          </div>
          </section>
          <section id="reach-out">
          <div data-theme="default">
            <ReachOutToUs />
          </div>  
          </section>
        </div>
      </div>
    </div>
  )
}
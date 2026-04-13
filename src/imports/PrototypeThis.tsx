import clsx from "clsx";
import img3 from "figma:asset/13e0bb7f661ef6f28ee3be1f7997fdb75f04468a.png";
import img4 from "figma:asset/e65c5793e372bfb258a9381db32f2ac887ac0bc6.png";
import img2 from "figma:asset/d1cb9b7c9f7c72145a34f060852eaff5a5d819cd.png";
import img5 from "figma:asset/7c9aef770cbbf077c4554e723f27fd6589c2dcbc.png";
import img1 from "figma:asset/996241c865a312f0bb5d81c48e9fdae403ab289d.png";
import img6 from "figma:asset/90afe1bd7630d018317a49ff3f7ab67e45429b3f.png";
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start justify-center relative size-full", additionalClassNames)}>
      <div className="relative shrink-0">
        <div className="flex flex-row items-center size-full">{children}</div>
      </div>
    </div>
  );
}

function ComponentForInteractionImage3() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img5} />
      <div className="absolute bg-gradient-to-b from-[45.453%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
    </div>
  );
}
type ContentBackground2Props = {
  additionalClassNames?: string;
};

function ContentBackground2({ additionalClassNames = "" }: ContentBackground2Props) {
  return (
    <div className={clsx("absolute backdrop-blur-[10px] bg-[rgba(0,0,0,0.1)] h-[128px] left-0 w-[960px]", additionalClassNames)}>
      <div className="flex flex-col justify-center size-full">
        <Wrapper additionalClassNames="px-[48px] py-[16px]">
          <div className="content-stretch flex gap-[24px] items-center relative">
            <Image additionalClassNames="size-[80px]" />
            <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0.852] relative shrink-0 text-[24px] whitespace-nowrap">{"Vijay Dhawan"}</p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 text-[16px] w-[715px]">{"Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."}</p>
            </div>
          </div>
        </Wrapper>
      </div>
    </div>
  );
}

function ComponentForInteractionImage2() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img3} />
      <div className="absolute bg-gradient-to-b from-[45.453%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
    </div>
  );
}
type ContentBackground1Props = {
  additionalClassNames?: string;
};

function ContentBackground1({ additionalClassNames = "" }: ContentBackground1Props) {
  return (
    <div className={clsx("absolute backdrop-blur-[8.333px] bg-[rgba(0,0,0,0.1)] h-[106.667px] left-0 w-[800px]", additionalClassNames)}>
      <div className="flex flex-col justify-center size-full">
        <Wrapper additionalClassNames="px-[40px] py-[13.333px]">
          <div className="content-stretch flex gap-[20px] items-center relative">
            <Image additionalClassNames="size-[66.667px]" />
            <div className="content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-left text-white">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0.852] relative shrink-0 text-[20px] whitespace-nowrap">{"Vijay Dhawan"}</p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 text-[13.33px] w-[595.833px]">{"Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."}</p>
            </div>
          </div>
        </Wrapper>
      </div>
    </div>
  );
}

function ComponentForInteractionImage1() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img1} />
      <div className="absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
    </div>
  );
}

function ComponentForInteractionImage() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img2} />
      <div className="absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
    </div>
  );
}
type ContentBackgroundProps = {
  additionalClassNames?: string;
};

function ContentBackground({ additionalClassNames = "" }: ContentBackgroundProps) {
  return (
    <div className={clsx("absolute backdrop-blur-[6.667px] bg-[rgba(0,0,0,0.1)] h-[85.333px] left-0 w-[640px]", additionalClassNames)}>
      <div className="flex flex-col justify-center size-full">
        <Wrapper additionalClassNames="px-[32px] py-[10.667px]">
          <div className="content-stretch flex gap-[16px] items-center relative">
            <Image additionalClassNames="size-[53.333px]" />
            <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-white">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0.852] relative shrink-0 text-[16px] whitespace-nowrap">{"Vijay Dhawan"}</p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 text-[10.67px] w-[476.667px]">{"Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."}</p>
            </div>
          </div>
        </Wrapper>
      </div>
    </div>
  );
}
type ImageProps = {
  additionalClassNames?: string;
};

function Image({ additionalClassNames = "" }: ImageProps) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <img alt="" className="absolute block max-w-none size-full" height="80" src={img4} width="80" />
    </div>
  );
}
type ArrowsProps = {
  className?: string;
  property1?: "arrow-left" | "arrow-right";
};

function Arrows({ className, property1 = "arrow-right" }: ArrowsProps) {
  const isArrowLeft = property1 === "arrow-left";
  return (
    <div className={className || "relative size-[24px]"}>
      <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-1px_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 2">
            <path d={isArrowLeft ? "M15 1H1" : "M1 1H15"} id="Vector" stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className={`absolute bottom-[20.83%] top-[20.83%] ${isArrowLeft ? "left-[20.83%] right-1/2" : "left-1/2 right-[20.83%]"}`} data-name="Vector">
        <div className="absolute inset-[-7.14%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 16">
            <path d={isArrowLeft ? "M8 15L1 8L8 1" : "M1 1L8 8L1 15"} id="Vector" stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type NavigationStateProps = {
  className?: string;
  state?: boolean;
};

function NavigationState({ className, state = false }: NavigationStateProps) {
  const isState = state;
  return (
    <div className={className || `relative ${isState ? "h-[8px] w-[12px]" : "size-[8px]"}`}>
      <div className={`absolute inset-0 rounded-[20px] ${isState ? "bg-[#333]" : "bg-[#efefef]"}`} />
    </div>
  );
}
type ComponentForInteractionProps = {
  className?: string;
  property1?: "Frame 10" | "Frame 11" | "Frame 6" | "Frame 7" | "Frame 8";
};

function ComponentForInteraction({ className, property1 = "Frame 6" }: ComponentForInteractionProps) {
  const isFrame10 = property1 === "Frame 10";
  const isFrame10OrFrame8OrFrame7OrFrame6 = ["Frame 10", "Frame 8", "Frame 7", "Frame 6"].includes(property1);
  const isFrame11 = property1 === "Frame 11";
  const isFrame6 = property1 === "Frame 6";
  const isFrame7 = property1 === "Frame 7";
  const isFrame8 = property1 === "Frame 8";
  return (
    <div className={className || "relative"}>
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[60px] py-[30px] relative">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Mask group">
            <div className="col-1 h-[480px] ml-0 mt-0 relative row-1 w-[1464px]">
              {isFrame11 && (
                <div className="absolute h-[320px] left-[824px] overflow-clip rounded-[32px] top-[80px] w-[640px]" data-name="3">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={img3} />
                    <div className="absolute bg-gradient-to-b from-[45.453%] from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.5)]" />
                  </div>
                  <ContentBackground additionalClassNames="top-[234.33px]" />
                </div>
              )}
              {["Frame 11", "Frame 10"].includes(property1) && (
                <div className={`absolute h-[320px] overflow-clip rounded-[40px] top-[80px] w-[640px] ${isFrame10 ? "left-[824px]" : "left-0"}`} data-name="2">
                  <ComponentForInteractionImage />
                  <ContentBackground additionalClassNames="top-[234.67px]" />
                </div>
              )}
              {["Frame 10", "Frame 8"].includes(property1) && (
                <div className={`absolute h-[320px] overflow-clip rounded-[40px] top-[80px] w-[640px] ${isFrame8 ? "left-[824px]" : "left-0"}`} data-name="1">
                  <ComponentForInteractionImage1 />
                  <ContentBackground additionalClassNames="top-[234.67px]" />
                </div>
              )}
              {["Frame 8", "Frame 7"].includes(property1) && (
                <div className={`absolute overflow-clip top-[80px] ${isFrame7 ? "h-[320.5px] left-[823px] rounded-[35.611px] w-[641px]" : "h-[320px] left-0 rounded-[40px] w-[640px]"}`} data-name="5">
                  <div aria-hidden="true" className={`absolute inset-0 pointer-events-none ${isFrame7 ? "rounded-[35.611px]" : "rounded-[40px]"}`}>
                    <img alt="" className={`absolute max-w-none object-cover size-full ${isFrame7 ? "rounded-[35.611px]" : "rounded-[40px]"}`} src={img6} />
                    <div className={`absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 to-[rgba(0,0,0,0.5)] ${isFrame7 ? "rounded-[35.611px]" : "rounded-[40px]"}`} />
                  </div>
                  <div className={`absolute bg-[rgba(0,0,0,0.1)] left-0 ${isFrame7 ? "backdrop-blur-[6.677px] h-[85.467px] top-[235.03px] w-[641px]" : "backdrop-blur-[6.667px] h-[85.333px] top-[234.67px] w-[640px]"}`} data-name="Content_Background">
                    <div className="flex flex-col justify-center size-full">
                      <div className={`content-stretch flex flex-col items-start justify-center relative size-full ${isFrame7 ? "px-[32.05px] py-[10.683px]" : "px-[32px] py-[10.667px]"}`}>
                        <div className="relative shrink-0">
                          <div className="flex flex-row items-center size-full">
                            <div className={`content-stretch flex items-center relative ${isFrame7 ? "gap-[16.025px]" : "gap-[16px]"}`}>
                              <div className={`relative shrink-0 ${isFrame7 ? "size-[53.417px]" : "size-[53.333px]"}`}>
                                <img alt="" className="absolute block max-w-none size-full" height="80" src={img4} width="80" />
                              </div>
                              <div className={`content-stretch flex flex-col items-start not-italic relative shrink-0 text-white ${isFrame7 ? "gap-[8.013px]" : "gap-[8px]"}`}>
                                <p className={`font-["Inter:Bold",sans-serif] font-bold leading-[0.852] relative shrink-0 whitespace-nowrap ${isFrame7 ? "text-[16.03px]" : "text-[16px]"}`}>Vijay Dhawan</p>
                                <p className={`font-["Inter:Regular",sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 ${isFrame7 ? "text-[10.68px] w-[477.411px]" : "text-[10.67px] w-[476.667px]"}`}>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {["Frame 7", "Frame 6"].includes(property1) && (
                <div className={`absolute h-[320px] overflow-clip rounded-[40px] top-[80px] w-[640px] ${isFrame6 ? "left-[824px]" : "left-0"}`} data-name="4">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img5} />
                    <div className={`absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)] ${isFrame6 ? "from-[58.652%]" : "from-[45.453%]"}`} />
                  </div>
                  {isFrame7 && <ContentBackground additionalClassNames="top-[234.33px]" />}
                </div>
              )}
              {isFrame11 && (
                <button className="absolute block cursor-pointer h-[400px] left-[591px] overflow-clip rounded-[33.333px] top-[40px] w-[800px]" data-name="4">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[33.333px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[33.333px] size-full" src={img5} />
                    <div className="absolute bg-gradient-to-b from-[45.453%] from-[rgba(0,0,0,0)] inset-0 rounded-[33.333px] to-[rgba(0,0,0,0.5)]" />
                  </div>
                  <ContentBackground1 additionalClassNames="top-[292.92px]" />
                </button>
              )}
              {["Frame 11", "Frame 7"].includes(property1) && (
                <button className={`absolute block cursor-pointer h-[400px] overflow-clip top-[40px] w-[800px] ${isFrame7 ? "left-[591px] rounded-[40px]" : "left-[73px] rounded-[50px]"}`} data-name="1">
                  <div aria-hidden="true" className={`absolute inset-0 pointer-events-none ${isFrame7 ? "rounded-[40px]" : "rounded-[50px]"}`}>
                    <img alt="" className={`absolute max-w-none object-cover size-full ${isFrame7 ? "rounded-[40px]" : "rounded-[50px]"}`} src={img1} />
                    <div className={`absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 to-[rgba(0,0,0,0.5)] ${isFrame7 ? "rounded-[40px]" : "rounded-[50px]"}`} />
                  </div>
                  <ContentBackground1 additionalClassNames="top-[293.33px]" />
                </button>
              )}
              {["Frame 10", "Frame 7"].includes(property1) && (
                <button className={`absolute block cursor-pointer h-[400px] overflow-clip rounded-[40px] top-[40px] w-[800px] ${isFrame7 ? "left-[73px]" : "left-[591px]"}`} data-name="3">
                  <ComponentForInteractionImage2 />
                  <ContentBackground1 additionalClassNames="top-[292.92px]" />
                </button>
              )}
              {isFrame11 && (
                <div className="absolute h-[480px] left-[252px] overflow-clip rounded-[48px] top-0 w-[960px]" data-name="5">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[48px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[48px] size-full" src={img6} />
                    <div className="absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 rounded-[48px] to-[rgba(0,0,0,0.5)]" />
                  </div>
                  <ContentBackground2 additionalClassNames="top-[352px]" />
                </div>
              )}
              {isFrame10 && (
                <>
                  <button className="absolute block cursor-pointer h-[400px] left-[73px] overflow-clip rounded-[40px] top-[40px] w-[800px]" data-name="5">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
                      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img6} />
                      <div className="absolute bg-gradient-to-b from-[58.652%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
                    </div>
                    <ContentBackground1 additionalClassNames="top-[293.33px]" />
                  </button>
                  <div className="absolute h-[480px] left-[252px] overflow-clip rounded-[40px] top-0 w-[960px]" data-name="4">
                    <ComponentForInteractionImage3 />
                    <ContentBackground2 additionalClassNames="top-[351.5px]" />
                  </div>
                </>
              )}
              {isFrame8 && (
                <>
                  <button className="absolute block cursor-pointer h-[397.5px] left-[596px] overflow-clip rounded-[40px] top-[40px] w-[795px]" data-name="2">
                    <ComponentForInteractionImage />
                    <div className="absolute backdrop-blur-[8.281px] bg-[rgba(0,0,0,0.1)] h-[106px] left-0 top-[291.5px] w-[795px]" data-name="Content_Background">
                      <div className="flex flex-col justify-center size-full">
                        <Wrapper additionalClassNames="px-[39.75px] py-[13.25px]">
                          <div className="content-stretch flex gap-[19.875px] items-center relative">
                            <Image additionalClassNames="size-[66.25px]" />
                            <div className="content-stretch flex flex-col gap-[9.938px] items-start not-italic relative shrink-0 text-left text-white">
                              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0.852] relative shrink-0 text-[19.88px] whitespace-nowrap">Vijay Dhawan</p>
                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 text-[13.25px] w-[592.109px]">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                            </div>
                          </div>
                        </Wrapper>
                      </div>
                    </div>
                  </button>
                  <button className="absolute block cursor-pointer h-[400px] left-[73px] overflow-clip rounded-[40px] top-[40px] w-[800px]" data-name="4">
                    <ComponentForInteractionImage3 />
                    <ContentBackground1 additionalClassNames="top-[292.92px]" />
                  </button>
                </>
              )}
              {["Frame 8", "Frame 6"].includes(property1) && (
                <div className={`absolute overflow-clip rounded-[40px] ${isFrame6 ? "h-[320px] left-0 top-[80px] w-[640px]" : "h-[480px] left-[252px] top-0 w-[960px]"}`} data-name="3">
                  <ComponentForInteractionImage2 />
                  {isFrame8 && <ContentBackground2 additionalClassNames="top-[351.5px]" />}
                </div>
              )}
              {isFrame7 && (
                <div className="absolute h-[480px] left-[252px] overflow-clip rounded-[40px] top-0 w-[960px]" data-name="2">
                  <ComponentForInteractionImage />
                  <ContentBackground2 additionalClassNames="top-[352px]" />
                </div>
              )}
              {isFrame6 && (
                <>
                  <button className="absolute block cursor-pointer h-[400px] left-[591px] overflow-clip rounded-[40px] top-[40px] w-[800px]" data-name="5">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40px]">
                      <img alt="" className="absolute max-w-none object-cover rounded-[40px] size-full" src={img6} />
                      <div className="absolute bg-gradient-to-b from-[45.453%] from-[rgba(0,0,0,0)] inset-0 rounded-[40px] to-[rgba(0,0,0,0.5)]" />
                    </div>
                  </button>
                  <button className="absolute block cursor-pointer h-[400px] left-[73px] overflow-clip rounded-[40px] top-[40px] w-[800px]" data-name="2">
                    <ComponentForInteractionImage />
                  </button>
                  <div className="absolute h-[480px] left-[252px] overflow-clip rounded-[40px] top-0 w-[960px]" data-name="1">
                    <ComponentForInteractionImage1 />
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-[188px]">
            <Arrows className={`overflow-clip relative shrink-0 size-[24px] ${isFrame10OrFrame8OrFrame7OrFrame6 ? "block cursor-pointer" : ""}`} property1="arrow-left" />
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
              <NavigationState className={`relative shrink-0 ${isFrame6 ? "h-[8px] w-[12px]" : "size-[8px]"}`} state={isFrame6 ? true : undefined} />
              <NavigationState className={`relative shrink-0 ${isFrame10OrFrame8OrFrame7OrFrame6 ? "size-[8px]" : "h-[8px] w-[12px]"}`} state={isFrame11 ? true : undefined} />
              <NavigationState className={`relative shrink-0 ${isFrame10 ? "h-[8px] w-[12px]" : "size-[8px]"}`} state={isFrame10 ? true : undefined} />
              <NavigationState className={`relative shrink-0 ${isFrame8 ? "h-[8px] w-[12px]" : "size-[8px]"}`} state={isFrame8 ? true : undefined} />
              <NavigationState className={`relative shrink-0 ${isFrame7 ? "h-[8px] w-[12px]" : "size-[8px]"}`} state={isFrame7 ? true : undefined} />
            </div>
            <Arrows className="block cursor-pointer overflow-clip relative shrink-0 size-[24px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PrototypeThis() {
  return (
    <div className="bg-white relative size-full" data-name="Prototype this">
      <div className="absolute content-stretch flex gap-[32px] items-center left-[783px] top-[121px]">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="bg-[#dbdbdb] col-1 h-[58.593px] ml-[32.23px] mt-0 rounded-[2.344px] row-1 w-[93.748px]" />
          <div className="bg-[#dbdbdb] col-1 h-[44.53px] ml-[129.49px] mt-[7.03px] rounded-br-[2.344px] rounded-tr-[2.344px] row-1 w-[14.062px]" />
          <div className="col-1 flex h-[44.53px] items-center justify-center ml-[14.65px] mt-[7.03px] relative row-1 w-[14.062px]">
            <div className="flex-none rotate-180">
              <div className="bg-[#dbdbdb] h-[44.53px] rounded-br-[2.344px] rounded-tr-[2.344px] w-[14.062px]" />
            </div>
          </div>
          <div className="bg-[#dbdbdb] col-1 h-[31.64px] ml-[147.07px] mt-[13.48px] rounded-br-[2.344px] rounded-tr-[2.344px] row-1 w-[11.133px]" />
          <div className="col-1 flex h-[31.64px] items-center justify-center ml-0 mt-[13.48px] relative row-1 w-[11.133px]">
            <div className="flex-none rotate-180">
              <div className="bg-[#dbdbdb] h-[31.64px] rounded-br-[2.344px] rounded-tr-[2.344px] w-[11.133px]" />
            </div>
          </div>
        </div>
        <div className="h-[76.5px] relative shrink-0 w-0">
          <div className="absolute inset-[0_-0.5px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 76.5">
              <path d="M0.5 0V76.5" id="Vector 1" opacity="0.2" stroke="var(--stroke-0, black)" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 whitespace-nowrap">
          <p className="font-['AktivGrotesk:Regular',sans-serif] leading-none relative shrink-0 text-[#ff484d] text-[32px] tracking-[-1.6px]">Rectangle</p>
          <p className="font-['AktivGrotesk:Bold',sans-serif] leading-[0.972] relative shrink-0 text-[#333] text-[72px] tracking-[-2.16px]">Carousel</p>
        </div>
      </div>
      <ComponentForInteraction className="absolute left-[249px] top-[285px]" />
    </div>
  );
}
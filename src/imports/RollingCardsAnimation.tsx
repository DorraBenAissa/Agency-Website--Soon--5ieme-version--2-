import clsx from "clsx";
import imgCopyRectangle1 from "figma:asset/1a459e9e0c4a62a5bcf1aab21ea88f1925832aa4.png";
import imgCopyRectangle2 from "figma:asset/776c8eb51d4322c55902b3a57ba2054bf4511331.png";
import imgCopyRectangle3 from "figma:asset/bdafa28c6d220a4ac6ddd54a6238831e92144469.png";
import imgCopyRectangle4 from "figma:asset/766b1b6834f7066b115fc1513bd6ea6e18c016eb.png";
import imgCopyRectangle5 from "figma:asset/ce4593f4aead636da3dcbc22540547daea73ef3a.png";
import imgCopyRectangle6 from "figma:asset/5c88ed3f2bae8cbcc1adc9a4e76d195fb242962e.png";
import svgPaths from "./svg-22fj17y83l";
import imgPrspctvLogoOneColourRgb1 from "figma:asset/f126bd15f5655dfde60dd75580b833d961240952.png";
import imgPngegg112 from "figma:asset/84a4325376d8f5ee496b00ba97778bcfbd2c6072.png";
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center left-[90.65px] w-0", additionalClassNames)}>
      {children}
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[500px] relative rounded-[100px] w-[300px]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[100px]">
        {children}
      </div>
    </div>
  );
}

function Component1CopyRectangleImage1() {
  return (
    <Wrapper>
      <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
      <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle6} />
    </Wrapper>
  );
}
type Component1CopyRectangleImageProps = {
  additionalClassNames?: string;
};

function Component1CopyRectangleImage({ additionalClassNames = "" }: Component1CopyRectangleImageProps) {
  return (
    <div className={clsx("h-[500px] rounded-[100px] w-[300px]", additionalClassNames)}>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[100px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle5} />
      </div>
    </div>
  );
}
type ComponentProps = {
  className?: string;
  property1?: "Frame 1" | "Frame 2" | "Frame 3" | "Frame 4" | "Frame 5" | "Frame 6";
};

function Component({ className, property1 = "Frame 1" }: ComponentProps) {
  const isFrame1 = property1 === "Frame 1";
  const isFrame2 = property1 === "Frame 2";
  const isFrame2OrFrame3OrFrame4OrFrame5OrFrame6 = ["Frame 2", "Frame 3", "Frame 4", "Frame 5", "Frame 6"].includes(property1);
  const isFrame3 = property1 === "Frame 3";
  const isFrame4 = property1 === "Frame 4";
  const isFrame5 = property1 === "Frame 5";
  const isFrame6 = property1 === "Frame 6";
  return (
    <div className={className || "h-[1450.049px] relative w-[1501.136px]"}>
      <div className={`absolute contents ${isFrame6 ? "h-[2006.245px] left-[-261.91px] top-[-278.1px] w-[2024.956px]" : isFrame5 ? "h-[1517.62px] left-[17.01px] top-[-33.79px] w-[1467.121px]" : isFrame4 ? "h-[2009.335px] left-[-263.27px] top-[-279.64px] w-[2027.668px]" : isFrame3 ? "h-[1994.741px] left-[-256.83px] top-[-272.35px] w-[2014.798px]" : isFrame2 ? "h-[1517.442px] left-[17.1px] top-[-33.7px] w-[1466.936px]" : "h-[2003.313px] left-[-260.62px] top-[-276.63px] w-[2022.377px]"}`} data-name="Linked Path Group">
        <div className={`absolute flex items-center justify-center ${isFrame6 ? "left-[68.32px] size-[1365.96px] top-[42.17px]" : isFrame5 ? "left-[245.36px] size-[1011.37px] top-[218.78px]" : isFrame4 ? "left-[66.35px] size-[1367.926px] top-[40.37px]" : isFrame3 ? "left-[70.53px] size-[1358.62px] top-[45.57px]" : isFrame2 ? "left-[244.48px] size-[1011.247px] top-[219.97px]" : "left-[68.78px] size-[1364.093px] top-[43.67px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className={`flex-none ${isFrame6 ? "rotate-[-29.99deg]" : isFrame5 ? "rotate-[-89.34deg]" : isFrame4 ? "rotate-[-149.7deg]" : isFrame3 ? "rotate-[151.12deg]" : isFrame2 ? "rotate-[89.35deg]" : "rotate-[29.7deg]"}`}>
            <div className="relative size-[1000px]" data-name="[Linked] Ellipse 1">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g id="[Linked] Ellipse 1" />
              </svg>
            </div>
          </div>
        </div>
        <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[509.757px] left-[892.85px] top-[220.35px] w-[583.011px]" : isFrame5 ? "h-[503.398px] left-[603.92px] top-[-27.2px] w-[305.698px]" : isFrame4 ? "h-[511.284px] left-[27.09px] top-[216.42px] w-[583.056px]" : isFrame3 ? "h-[504.186px] left-[20.68px] top-[714.29px] w-[582.71px]" : isFrame2 ? "h-[503.361px] left-[602.94px] top-[973.89px] w-[305.636px]" : "h-[508.321px] left-[893.66px] top-[719.29px] w-[582.953px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className={`flex-none ${isFrame6 ? "rotate-[60.01deg]" : isFrame5 ? "rotate-[0.66deg]" : isFrame4 ? "rotate-[-59.7deg]" : isFrame3 ? "rotate-[-118.88deg]" : isFrame2 ? "rotate-[179.35deg]" : "rotate-[119.7deg]"}`}>
            <Wrapper>
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle1} />
            </Wrapper>
          </div>
        </div>
        <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[509.115px] left-[892.89px] top-[720.62px] w-[582.987px]" : isFrame5 ? "h-[507.293px] left-[895.46px] top-[225.65px] w-[582.904px]" : isFrame4 ? "h-[500.785px] left-[602.18px] top-[-26.14px] w-[301.31px]" : isFrame3 ? "h-[514.518px] left-[30.12px] top-[209.27px] w-[583.095px]" : isFrame2 ? "h-[513.701px] left-[28.38px] top-[723.76px] w-[583.093px]" : "h-[502.34px] left-[601.59px] top-[974.62px] w-[303.916px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className={`flex-none ${isFrame6 ? "rotate-[119.86deg]" : isFrame5 ? "rotate-[60.51deg]" : isFrame4 ? "rotate-[0.15deg]" : isFrame3 ? "rotate-[-59.03deg]" : isFrame2 ? "rotate-[-120.8deg]" : "rotate-[179.55deg]"}`}>
            <Wrapper>
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle2} />
            </Wrapper>
          </div>
        </div>
        <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[500.838px] left-[598.7px] top-[974.81px] w-[301.399px]" : isFrame5 ? "h-[513.735px] left-[888.77px] top-[724.13px] w-[583.093px]" : isFrame4 ? "h-[507.566px] left-[894.14px] top-[224.35px] w-[582.918px]" : isFrame3 ? "h-[506.52px] left-[605.91px] top-[-28.32px] w-[310.998px]" : isFrame2 ? "h-[507.329px] left-[23.65px] top-[225.23px] w-[582.905px]" : "h-[510.544px] left-[26.63px] top-[721.18px] w-[583.036px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className={`flex-none ${isFrame6 ? "rotate-[-179.84deg]" : isFrame5 ? "rotate-[120.81deg]" : isFrame4 ? "rotate-[60.45deg]" : isFrame3 ? "rotate-[1.27deg]" : isFrame2 ? "rotate-[-60.5deg]" : "rotate-[-120.15deg]"}`}>
            <Wrapper>
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle3} />
            </Wrapper>
          </div>
        </div>
        <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[507.556px] left-[24.82px] top-[717.88px] w-[582.917px]" : isFrame5 ? "h-[505.655px] left-[586.63px] top-[971.54px] w-[309.522px]" : isFrame4 ? "h-[513.433px] left-[888.47px] top-[723.27px] w-[583.091px]" : isFrame3 ? "h-[501.909px] left-[898.28px] top-[235.89px] w-[582.529px]" : isFrame2 ? "h-[501.074px] left-[597.49px] top-[-24.94px] w-[301.793px]" : "h-[510.511px] left-[26.96px] top-[219.31px] w-[583.035px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className={`flex-none ${isFrame6 ? "rotate-[-119.55deg]" : isFrame5 ? "rotate-[-178.9deg]" : isFrame4 ? "rotate-[120.74deg]" : isFrame3 ? "rotate-[61.56deg]" : isFrame2 ? "rotate-[-0.21deg]" : "rotate-[-59.86deg]"}`}>
            <Wrapper>
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-[100px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-[100px] size-full" src={imgCopyRectangle4} />
            </Wrapper>
          </div>
        </div>
        {isFrame2OrFrame3OrFrame4OrFrame5OrFrame6 && (
          <>
            <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[511.196px] left-[27.66px] top-[217.82px] w-[583.054px]" : isFrame5 ? "h-[505.161px] left-[22.83px] top-[715.33px] w-[582.778px]" : isFrame4 ? "h-[502.972px] left-[593.34px] top-[972.91px] w-[304.98px]" : isFrame3 ? "h-[516.526px] left-[885.46px] top-[726.67px] w-[583.079px]" : "h-[511.654px] left-[889.75px] top-[216.45px] w-[583.065px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
              <div className={`flex-none ${isFrame6 ? "rotate-[-59.72deg]" : isFrame5 ? "rotate-[-119.07deg]" : isFrame4 ? "rotate-[-179.43deg]" : isFrame3 ? "rotate-[121.39deg]" : "rotate-[59.62deg]"}`}>
                <Component1CopyRectangleImage additionalClassNames="relative" />
              </div>
            </div>
            <div className={`absolute flex items-center justify-center ${isFrame6 ? "h-[503.024px] left-[602.18px] top-[-26.43px] w-[305.067px]" : isFrame5 ? "h-[515.753px] left-[31.01px] top-[208.75px] w-[583.089px]" : isFrame4 ? "h-[505.439px] left-[22.89px] top-[716.48px] w-[582.796px]" : isFrame3 ? "h-[508.634px] left-[579.44px] top-[970.48px] w-[314.621px]" : "h-[509.432px] left-[892.84px] top-[718.91px] w-[582.999px]"}`} style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
              <div className={`flex-none ${isFrame6 ? "rotate-[0.58deg]" : isFrame5 ? "rotate-[-58.77deg]" : isFrame4 ? "rotate-[-119.13deg]" : isFrame3 ? "rotate-[-178.31deg]" : "rotate-[119.92deg]"}`}>
                <Component1CopyRectangleImage1 />
              </div>
            </div>
          </>
        )}
        {isFrame1 && (
          <>
            <Component1CopyRectangleImage additionalClassNames="absolute left-[599.96px] top-[-24.44px]" />
            <div className="absolute flex h-[508.456px] items-center justify-center left-[892.79px] top-[222.07px] w-[582.959px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
              <div className="flex-none rotate-[60.27deg]">
                <Component1CopyRectangleImage1 />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function RollingCardsAnimation() {
  return (
    <div className="bg-white relative size-full" data-name="Rolling Cards Animation">
      <p className="absolute font-['SF_Pro_Display:Bold',sans-serif] leading-[0] left-[434px] not-italic text-[#e70000] text-[0px] top-[167px] whitespace-nowrap">
        <span className="leading-[normal] text-[200px]">Trending’s.</span>
        <span className="leading-[normal] text-[50px] tracking-[-12px]">uk</span>
      </p>
      <div className="absolute h-[53px] left-[70px] top-[51px] w-[204px]" data-name="prspctv-logo-one-colour-rgb 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrspctvLogoOneColourRgb1} />
      </div>
      <div className="absolute h-[1903.094px] left-[487.07px] opacity-5 top-[-441.09px] w-[1496.93px]" data-name="pngegg (11) 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPngegg112} />
      </div>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[960px] not-italic text-[#2a2a2a] text-[22px] top-[63.14px] uppercase whitespace-nowrap">Home</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[1296.22px] not-italic text-[#2a2a2a] text-[22px] top-[63.14px] uppercase whitespace-nowrap">about</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[1442.86px] not-italic text-[#2a2a2a] text-[22px] top-[63.14px] uppercase whitespace-nowrap">contact</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[1085px] not-italic text-[#2a2a2a] text-[22px] top-[63.14px] whitespace-nowrap">PRODUCTS</p>
      <div className="absolute h-0 left-[933px] top-[106px] w-[122px]">
        <div className="absolute inset-[-4px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 122 4">
            <line id="Line 4" stroke="var(--stroke-0, #1C4D78)" strokeWidth="4" x2="122" y1="2" y2="2" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[1816px] overflow-clip size-[34px] top-[59.64px]" data-name="cart2">
        <div className="absolute inset-[12.5%_6.25%_0_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.8747 29.75">
            <path d={svgPaths.p18e35280} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute contents left-[69.65px] top-[344.14px]">
        <div className="absolute flex h-[104px] items-center justify-center left-[77.15px] top-[344.14px] w-[27px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative text-[#b3b3b3] text-[22px] uppercase whitespace-nowrap">PRSPCTV</p>
          </div>
        </div>
        <div className="absolute contents left-[69.65px] top-[570.25px]" data-name="Social Icons">
          <div className="absolute left-[69.65px] overflow-clip size-[42px] top-[570.25px]" data-name="facebook-circle">
            <div className="absolute inset-[29.17%_40.2%_29.17%_40.36%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.1655 17.5">
                <path d={svgPaths.p2c2e3580} fill="var(--fill-0, #2A2A2A)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="absolute left-[69.65px] overflow-clip size-[42px] top-[612.25px]" data-name="twitter-circle">
            <div className="absolute inset-[33.33%_29.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 14">
                <path d={svgPaths.p271f8000} fill="var(--fill-0, #2A2A2A)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="absolute left-[69.65px] overflow-clip size-[42px] top-[654.25px]" data-name="youtube-circle">
            <div className="absolute inset-[35.52%_29.17%_35.32%_29.17%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 12.2465">
                <path d={svgPaths.p13a76c00} fill="var(--fill-0, #2A2A2A)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="absolute contents left-[69.65px] top-[696.25px]">
            <div className="absolute left-[69.65px] overflow-clip size-[42px] top-[696.25px]" data-name="youtube-circle" />
            <div className="absolute left-[84.31px] size-[13.31px] top-[710.92px]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.31 13.31">
                <g id="Vector">
                  <path d={svgPaths.pb01c680} fill="var(--fill-0, #2A2A2A)" />
                  <path d={svgPaths.p2f53300} fill="var(--fill-0, #2A2A2A)" />
                  <path d={svgPaths.p2ed50280} fill="var(--fill-0, #2A2A2A)" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <Wrapper1 additionalClassNames="h-[341.75px] top-[738.25px]">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[341.75px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 341.75 2">
                  <line id="Line 2" stroke="var(--stroke-0, black)" strokeWidth="2" x2="341.75" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </Wrapper1>
        <Wrapper1 additionalClassNames="h-[98px] top-[460.25px]">
          <div className="-rotate-90 flex-none">
            <div className="h-0 relative w-[98px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98 2">
                  <line id="Line 3" stroke="var(--stroke-0, black)" strokeWidth="2" x2="98" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </Wrapper1>
      </div>
      <Component className="absolute h-[1450.049px] left-[209px] top-[358px] w-[1501.136px]" />
    </div>
  );
}
import imgCard from "figma:asset/aa3affe02ef34441eb675b5ae49164a46a645f39.png";
import imgCard1 from "figma:asset/efc6778221d29bfa5b64c8216e800c6f5cc0800b.png";
import imgCard2 from "figma:asset/150e32ec856ed7f3abf3487b89f68c4014e3b9f5.png";
import imgCard3 from "figma:asset/990620d0ad074f1fbe76f2d5af2f1aa63b44141d.png";
type WrapperProps = {
  text: string;
  text1: string;
};

function Wrapper({ children, text, text1 }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className="flex flex-row items-end justify-center overflow-clip rounded-[inherit] size-full">
      <div className="content-stretch flex items-end justify-center p-[32px] relative size-full">
        <div className="flex h-[134px] items-center justify-center relative shrink-0 w-[71px]" style={{ "--transform-inner-width": "57", "--transform-inner-height": "31" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none">
            <div className="capitalize content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative text-white">
              <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[32px] text-center whitespace-nowrap">
                <p className="leading-[normal]">{text}</p>
              </div>
              <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[20px] text-left w-[min-content]">
                <p className="leading-[normal]">{text1}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TravelSlide() {
  return (
    <div className="relative size-full" data-name="travel slide">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center relative size-full">
          <div className="relative rounded-[12px] shrink-0 size-[600px]" data-name="card">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgCard} />
              <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0 rounded-[12px]" />
            </div>
            <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-end p-[32px] relative size-full">
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative">
                  <div className="capitalize content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-white" data-name="card info">
                    <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[32px] text-center whitespace-nowrap">
                      <p className="leading-[normal]">Thailand</p>
                    </div>
                    <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[20px] w-[min-content]">
                      <p className="leading-[normal]">22 Listing</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative rounded-[100px] shrink-0" data-name="btn">
                    <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[100px]" />
                    <div className="capitalize flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap">
                      <p className="leading-[normal]">Book Now</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button className="cursor-pointer h-[600px] relative rounded-[12px] shrink-0 w-[180px]" data-name="card">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgCard1} />
              <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0 rounded-[12px]" />
            </div>
            <Wrapper text="Belgium" text1="22 Listing" />
          </button>
          <button className="cursor-pointer h-[600px] relative rounded-[12px] shrink-0 w-[180px]" data-name="card">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgCard2} />
              <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0 rounded-[12px]" />
            </div>
            <Wrapper text="New york" text1="22 Listing" />
          </button>
          <button className="cursor-pointer h-[600px] relative rounded-[12px] shrink-0 w-[180px]" data-name="card">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgCard3} />
              <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0 rounded-[12px]" />
            </div>
            <Wrapper text="Germany" text1="22 Listing" />
          </button>
        </div>
      </div>
    </div>
  );
}
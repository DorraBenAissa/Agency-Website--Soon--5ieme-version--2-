import svgPaths from "./svg-sl4n6zmlg1";

function HeroSection1() {
  return <div className="absolute h-[1078.35px] left-[-23.85px] top-[-25.67px] w-[1001.7px]" data-name="HeroSection" />;
}

function HeroSection2() {
  return <div className="absolute h-[1026.771px] left-0 top-0 w-[953.889px]" data-name="HeroSection" style={{ backgroundImage: "linear-gradient(47.1074deg, rgba(49, 44, 133, 0.1) 0%, rgba(0, 0, 0, 0) 100%)" }} />;
}

function Container() {
  return (
    <div className="absolute bg-[#101828] h-[1026.771px] left-[953.89px] overflow-clip rounded-tl-[256px] top-[135.22px] w-[953.889px]" data-name="Container">
      <HeroSection1 />
      <HeroSection2 />
    </div>
  );
}

function Container1() {
  return <div className="absolute bg-[#f7ddd7] blur-[64px] left-[40px] rounded-[18641400px] size-[127.995px] top-[276.94px]" data-name="Container" />;
}

function Container2() {
  return <div className="absolute bg-[#c6d2ff] blur-[64px] left-[1675.78px] rounded-[18641400px] size-[191.997px] top-[638.84px]" data-name="Container" />;
}

function Container5() {
  return (
    <div className="absolute bg-[#f7ddd7] h-[35.99px] left-0 rounded-[18641400px] top-0 w-[312.3px]" data-name="Container">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#e26f57] text-[14px] top-[8.11px] whitespace-nowrap">Agence de communication globale à 360°</p>
    </div>
  );
}

function HeroSection3() {
  return (
    <div className="absolute h-[180px] left-0 top-[59.98px] w-[624.002px]" data-name="HeroSection">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[0] left-0 text-[#e26f57] text-[60px] top-[0.22px] tracking-[-1.5px] w-[590px]">
        <span className="leading-[60px]">Communication 360°</span>
        <span className="leading-[60px] text-[#101828]">{` pour faire rayonner votre marque.`}</span>
      </p>
    </div>
  );
}

function HeroSection4() {
  return (
    <div className="absolute h-[97.5px] left-0 top-[263.98px] w-[624.002px]" data-name="HeroSection">
      <p className="absolute font-['Plus_Jakarta_Sans:Light',sans-serif] font-light leading-[32.5px] left-0 text-[#4a5565] text-[20px] top-[0.33px] w-[567px]">{`Soon accompagne les marques ambitieuses dans leur développement et leur transformation grâce à la créativité, à l'expertise technique et à une vision stratégique.`}</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[182.89px] size-[20px] top-[17.99px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1ae0b780} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute bg-[#e26f57] h-[55.99px] left-0 overflow-clip rounded-[18641400px] shadow-[0px_10px_15px_-3px_rgba(226,111,87,0.2),0px_4px_6px_-4px_rgba(226,111,87,0.2)] top-[0.56px] w-[234.887px]" data-name="Link">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[32px] text-[16px] text-white top-[15.66px] whitespace-nowrap">Démarrer un projet</p>
      <Icon />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[0.556px] border-solid h-[57.101px] left-[250.89px] rounded-[18641400px] top-0 w-[226.354px]" data-name="Link">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[32px] text-[#101828] text-[16px] top-[15.66px] whitespace-nowrap">Prendre rendez-vous</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute h-[57.101px] left-0 top-[401.48px] w-[624.002px]" data-name="Container">
      <Link />
      <Link1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[458.576px] left-0 top-0 w-[624.002px]" data-name="Container">
      <Container5 />
      <HeroSection3 />
      <HeroSection4 />
      <Container6 />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[458.576px] left-[313.89px] top-[348.59px] w-[1280px]" data-name="Container">
      <Container4 />
    </div>
  );
}

export default function HeroSection() {
  return (
    <div className="relative size-full" data-name="HeroSection" style={{ backgroundImage: "linear-gradient(170.684deg, rgb(255, 255, 255) 0%, rgb(249, 250, 251) 50%, rgb(238, 242, 255) 100%)" }}>
      <Container />
      <Container1 />
      <Container2 />
      <Container3 />
    </div>
  );
}
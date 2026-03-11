import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';

// --- Components ---

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const ParallaxImage = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative w-full h-full ${className}`}>
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover scale-[1.5]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

// --- Sections ---

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-paper px-6 md:px-12 py-12">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1599939571322-792a326991f2?q=80&w=2000&auto=format&fit=crop" 
          alt="Bronze Texture" 
          className="w-full h-full object-cover opacity-10 mix-blend-multiply"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-paper/80"></div>
      </div>

      {/* Micro-copy corners (Rule 4) */}
      <div className="absolute top-8 left-8 text-[10px] font-mono text-line uppercase tracking-widest z-20 hidden md:block">Lat 34.76 N / Lon 113.65 E</div>
      <div className="absolute top-8 right-8 text-[10px] font-mono text-line uppercase tracking-widest z-20">Vol. 01 // 2026</div>
      <div className="absolute bottom-8 left-8 text-[10px] font-mono text-line uppercase tracking-widest z-20 hidden md:block">Henan Museum</div>

      {/* Main Content (Rule 1 & 4) */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 md:mt-32"
        >
          <h1 className="font-serif text-[28vw] md:text-[18vw] font-black text-ink tracking-tighter leading-[0.75] drop-shadow-sm">
            青铜
          </h1>
          <h1 className="font-serif text-[28vw] md:text-[18vw] font-black text-ink tracking-tighter leading-[0.75] ml-[15vw] md:ml-[20vw] drop-shadow-sm">
            史诗
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="self-end w-full md:w-auto max-w-md mb-12 md:mr-24"
        >
          {/* Hairline (Rule 3) */}
          <div className="h-[0.5px] w-32 bg-bronze-500 mb-8"></div>
          <p className="font-serif text-3xl md:text-5xl text-ink tracking-widest mb-6 leading-tight drop-shadow-sm">
            欧亚大陆<br/>青铜艺术展
          </p>
          <p className="font-mono text-[10px] md:text-xs text-line leading-relaxed uppercase tracking-[0.3em]">
            Bronze Epic • Eurasian Steppes
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const InfoSection = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-paper relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-24">
        {/* Left Column (Rule 1 & 5) */}
        <div className="w-full md:w-5/12 pt-0 md:pt-40">
          <FadeIn delay={0.1}>
            {/* Hairline */}
            <div className="h-[0.5px] w-full bg-line mb-12"></div>
            <p className="font-serif text-2xl md:text-4xl leading-[1.6] text-ink tracking-wide">
              青铜，人类最初掌握的合金之一，因自身出色的特性，带领人类走出了漫长的石器时代。
            </p>
            <div className="mt-16 pl-8 border-l-[0.5px] border-line">
              <p className="font-sans text-sm text-ink/70 leading-relaxed">
                青铜器因而成为一面棱镜，既折射出人类文明的普遍发展规律，也闪耀着多元文化的独特光芒。
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-4/12 flex flex-col gap-24">
          <FadeIn delay={0.3} className="relative">
            {/* Hairline */}
            <div className="absolute -left-6 top-0 w-[0.5px] h-24 bg-bronze-500"></div>
            <div className="text-[10px] font-mono text-line mb-4 tracking-[0.2em]">01 // SCALE</div>
            <p className="font-serif text-6xl md:text-7xl text-ink mb-4 tracking-tighter drop-shadow-sm">250+</p>
            <p className="text-ink/60 text-sm tracking-widest font-serif">件 (套) 拟调集文物</p>
          </FadeIn>
          
          <FadeIn delay={0.5} className="relative ml-0 md:ml-12">
            <div className="absolute -left-6 top-0 w-[0.5px] h-24 bg-line"></div>
            <div className="text-[10px] font-mono text-line mb-4 tracking-[0.2em]">02 // TIME</div>
            <p className="font-serif text-6xl md:text-7xl text-ink mb-4 tracking-tighter drop-shadow-sm">2026</p>
            <p className="text-ink/60 text-sm tracking-widest font-serif">跨越千年的相遇</p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const timelineData = [
  {
    year: "16-15th C. BC",
    title: "掌火之匠",
    subtitle: "铜合金凸缘斧",
    description: "古代工匠不断尝试不同的冶炼方法，最终形成了较为稳定的标准化青铜冶炼技术。这是人类从矿物到金属的飞跃性转变的核心历程。",
    image: "https://images.unsplash.com/photo-1588007375246-3ee823ef4851?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "1504-1425 BC",
    title: "贸易之网",
    subtitle: "底比斯壁画",
    description: "人类对金属原料的渴望推动了跨区域贸易的繁荣，将散落的文明星火链接成一张紧密交织的网络。跨越大漠、高山与未知的海域，人与人、城与城由此相遇。",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "商代晚期",
    title: "礼仪之邦",
    subtitle: "妇好鸮尊",
    description: "在中原地区，青铜器被纳入既有的祭祀体系之中，成为构建祭祀与礼制系统的重要物质载体。青铜不仅是祭祀活动中不可或缺的实用器物，也成为王权合法性与政治秩序得以“可视化”的关键媒介。",
    image: "https://images.unsplash.com/photo-1544413660-299165566b1d?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "9-8th C. BC",
    title: "灵韵之地",
    subtitle: "女性供奉者雕像",
    description: "在北方草原地区，青铜器物与巫术实践、祖先崇拜及动物崇拜相结合。以动物形象铸造的青铜器常被赋予超自然力量，既作为沟通人与神灵、祖先的媒介，也体现出对自然力量的敬畏。",
    image: "https://images.unsplash.com/photo-1534008897995-27a23e859048?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "1-2nd C. AD",
    title: "神佑之海",
    subtitle: "罗马帝国青铜像",
    description: "在地中海地区，青铜器广泛出现在神庙供奉与宗教仪式之中，成为连接神祇与世俗权力的重要媒介。大型青铜雕像凭借其规模与视觉冲击力，在世俗空间中强化着皇权与贵族阶层的政治威望与社会地位。",
    image: "https://images.unsplash.com/photo-1599939571322-792a326991f2?q=80&w=800&auto=format&fit=crop"
  }
];

const Timeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 px-6 md:px-12 bg-paper relative z-10">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="mb-32">
            <div className="h-[0.5px] w-full bg-line mb-8"></div>
            <h2 className="font-serif text-6xl md:text-8xl text-ink tracking-tighter drop-shadow-sm">时光之痕</h2>
            <p className="font-mono text-[10px] tracking-[0.3em] text-bronze-500 uppercase mt-6 ml-2">Timeline of Bronze</p>
          </div>
        </FadeIn>

        <div className="flex flex-col md:flex-row gap-16 md:gap-8">
          {/* Track on the left */}
          <div className="w-full md:w-1/4 flex flex-col gap-12 border-l-[0.5px] border-line pl-8">
            {timelineData.map((item, index) => (
              <div key={index} onClick={() => setActiveIndex(index)} className="cursor-pointer group relative">
                {/* Hairline indicator */}
                <div className={`absolute -left-8 top-1/2 w-8 h-[0.5px] transition-colors duration-300 ${activeIndex === index ? 'bg-bronze-500' : 'bg-transparent group-hover:bg-line'}`}></div>
                <span className={`font-mono text-[10px] tracking-[0.2em] block mb-2 transition-colors duration-300 ${activeIndex === index ? 'text-bronze-500' : 'text-line group-hover:text-ink/40'}`}>
                  {item.year}
                </span>
                <span className={`font-serif text-2xl transition-colors duration-300 ${activeIndex === index ? 'text-ink' : 'text-ink/40 group-hover:text-ink/70'}`}>
                  {item.title}
                </span>
              </div>
            ))}
          </div>

          {/* Detail on the right (Rule 2: Layering) */}
          <div className="w-full md:w-3/4 md:pl-24 pt-12 md:pt-0">
            <AnimatePresence mode="popLayout">
              <motion.div 
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Image */}
                <div className="w-[85%] md:w-[65%] ml-auto relative z-10">
                  <div className="aspect-[4/5] md:aspect-square overflow-hidden drop-shadow-sm">
                    <motion.img 
                      src={timelineData[activeIndex].image} 
                      alt={timelineData[activeIndex].title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                
                {/* Overlapping Text Box (Rule 2) */}
                <div className="w-[90%] md:w-[55%] bg-paper/90 backdrop-blur-md p-8 md:p-12 absolute bottom-[-5%] md:bottom-12 left-0 z-20 border-[0.5px] border-line">
                   <div className="text-[10px] font-mono text-bronze-500 mb-6 tracking-[0.2em]">{timelineData[activeIndex].year}</div>
                   <h3 className="font-serif text-4xl md:text-5xl text-ink mb-4 tracking-tighter">{timelineData[activeIndex].title}</h3>
                   <h4 className="font-serif text-lg text-ink/60 mb-8 italic">{timelineData[activeIndex].subtitle}</h4>
                   <p className="font-sans text-sm text-ink/80 leading-relaxed">{timelineData[activeIndex].description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Chapter = ({ num, title, desc, imgSrc, reverse = false }: { num: string, title: string, desc: string, imgSrc: string, reverse?: boolean }) => {
  return (
    <section className="relative min-h-[120vh] w-full py-32 overflow-hidden bg-paper">
      {/* Giant Background Number (Rule 2 & 4) */}
      <div className={`absolute top-20 ${reverse ? 'right-[-5vw]' : 'left-[-5vw]'} text-[50vw] md:text-[40vw] font-sans font-black text-line/30 leading-none z-0 select-none tracking-tighter`}>
        {num}
      </div>
      
      {/* Image - Offset (Rule 1) */}
      <div className={`absolute top-[15vh] md:top-[20vh] ${reverse ? 'left-[5vw] md:left-[10vw]' : 'right-[5vw] md:right-[10vw]'} w-[85vw] md:w-[45vw] z-10`}>
         <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden drop-shadow-sm">
           <ParallaxImage src={imgSrc} alt={title} />
         </div>
         {/* Hairline near image (Rule 3) */}
         <div className={`absolute top-1/2 ${reverse ? '-right-24' : '-left-24'} w-24 h-[0.5px] bg-line hidden md:block`}></div>
      </div>

      {/* Text - Overlapping (Rule 2) */}
      <div className={`absolute bottom-[10vh] md:bottom-[20vh] ${reverse ? 'right-[5vw] md:right-[15vw]' : 'left-[5vw] md:left-[15vw]'} w-[90vw] md:w-[40vw] z-20`}>
         <FadeIn>
           <div className="text-[10px] font-mono text-bronze-500 mb-6 tracking-[0.2em]">CHAPTER {num}</div>
           <h2 className="font-serif text-6xl md:text-8xl text-ink mb-12 tracking-tighter leading-[0.85] drop-shadow-sm">{title}</h2>
           <div className="pl-6 md:pl-12 border-l-[0.5px] border-line bg-paper/60 backdrop-blur-md p-6 md:p-8">
             <p className="font-sans text-sm md:text-base text-ink/80 leading-[1.8]">{desc}</p>
           </div>
         </FadeIn>
      </div>
    </section>
  );
};

const Exhibitors = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-paper relative">
      <div className="absolute top-0 left-12 right-12 h-[0.5px] bg-line"></div>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-[10px] font-mono text-line mb-4 tracking-[0.2em]">EXHIBITORS</div>
          <h2 className="font-serif text-5xl md:text-7xl text-ink mb-24 tracking-tighter drop-shadow-sm">参展单位</h2>
        </FadeIn>
        
        <div className="flex flex-col md:flex-row justify-between gap-24 md:gap-12">
          <FadeIn delay={0.2} className="w-full md:w-5/12">
            <div className="h-[0.5px] w-12 bg-bronze-500 mb-8"></div>
            <h3 className="text-[10px] font-mono tracking-[0.2em] text-line mb-12">境外 (拟定) OVERSEAS</h3>
            <ul className="space-y-12 font-serif text-2xl md:text-3xl text-ink">
              <li>都灵埃及博物馆 <span className="block text-[10px] font-mono text-line mt-2 tracking-widest">MUSEO EGIZIO</span></li>
              <li>都灵王宫博物馆 <span className="block text-[10px] font-mono text-line mt-2 tracking-widest">MUSEI REALI TORINO</span></li>
              <li>国立伊特鲁里亚博物馆 <span className="block text-[10px] font-mono text-line mt-2 tracking-widest">MUSEO NAZIONALE ETRUSCO</span></li>
            </ul>
          </FadeIn>

          <FadeIn delay={0.4} className="w-full md:w-5/12 md:pt-32">
            <div className="h-[0.5px] w-12 bg-line mb-8"></div>
            <h3 className="text-[10px] font-mono tracking-[0.2em] text-line mb-12">中国 (拟定) CHINA</h3>
            <ul className="space-y-12 font-serif text-2xl md:text-3xl text-ink">
              <li>河南博物院</li>
              <li>宝鸡青铜器博物院</li>
              <li>甘肃省博物馆</li>
              <li>河北博物院</li>
              <li>山西博物院</li>
              <li>宁夏固原博物馆</li>
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 px-6 md:px-12 bg-paper relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[0.5px] bg-line"></div>
      <FadeIn className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
        <div>
          <h2 className="font-serif text-5xl md:text-7xl text-ink tracking-tighter mb-6 drop-shadow-sm">传递文化温度</h2>
          <p className="font-mono text-[10px] tracking-[0.3em] text-bronze-500 uppercase">Sharing the warmth of culture</p>
        </div>
        
        <div className="flex flex-col gap-4 text-[10px] font-mono text-line uppercase tracking-widest">
          <p>Contact: Mr. Dai 134 8882 6693</p>
          <p>Web: en.china-exhibition.cn</p>
          <p className="mt-8 opacity-60">© 2026 KYUN Exhibition LTD</p>
        </div>
      </FadeIn>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-paper min-h-screen selection:bg-bronze-500/20 selection:text-ink">
      <Hero />
      <InfoSection />
      <Timeline />
      
      <div className="bg-paper relative">
        <Chapter 
          num="01"
          title="探索之火"
          desc="没有人知道，人类第一次与铜相遇发生在何时何地。或许是在山中拾起的一块泛着金红光泽的石头，或许是在火焰中观察到它的韧性与可塑性。本章将追溯人类发现铜矿石，并在火焰中实现从矿物到金属的飞跃性转变的核心历程。"
          imgSrc="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop"
        />
        
        <Chapter 
          num="02"
          title="实用的革命"
          desc="掌握了新材料与新技术的人类，首先将其投入实用领域：更坚韧的青铜工具被用于加工木石、开垦农田；更锋利的矛与箭则应用于狩猎和军事冲突。青铜深刻重塑了古代社会的经济基础与军事形态。"
          imgSrc="https://images.unsplash.com/photo-1588007375246-3ee823ef4851?q=80&w=1200&auto=format&fit=crop"
          reverse
        />

        <Chapter 
          num="03"
          title="神权的加冕"
          desc="由于其稀有与珍贵，青铜被社会上层阶级垄断。他们将青铜从日常实用中剥离，赋予其厚重的精神属性和政治内涵。青铜既是象征权力合法性、沟通天地神祇的“礼器”，也参与塑造社会规范与礼仪。"
          imgSrc="https://images.unsplash.com/photo-1544413660-299165566b1d?q=80&w=1200&auto=format&fit=crop"
        />

        <Chapter 
          num="04"
          title="尘世之歌"
          desc="随着青铜冶铸技术逐渐成熟、原材料获取更加便利，青铜逐渐褪去神圣色彩，走进更为广阔的日常生活之中。那些曾被持握、佩戴与传递的青铜器物，在岁月流逝中逐渐承载起具体而细微的生活记忆。"
          imgSrc="https://images.unsplash.com/photo-1534008897995-27a23e859048?q=80&w=1200&auto=format&fit=crop"
          reverse
        />
      </div>

      <Exhibitors />
      <Footer />
    </div>
  );
}

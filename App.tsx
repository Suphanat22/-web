import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import { 
  Trophy, Award, Users, Sparkles, 
  ChevronRight, Copy, Check, ExternalLink, ShieldCheck, 
  Gamepad2, X, Target, HelpCircle, TrendingUp, Info, Zap, Calendar, Heart
} from "lucide-react";
import { RoadmapStep, CommunityCard, StatItem } from "./types";

export default function App() {
  // Navigation & Page State
  const [activeRoadmapIndex, setActiveRoadmapIndex] = useState<number>(0);
  const [copiedState, setCopiedState] = useState<Record<string, boolean>>({});

  // Scrims Dashboard State (Interactive Feature)
  const [scrimList, setScrimList] = useState([
    { id: 1, name: "รวมทัวร์โดดร่ม Daily Cup #204", time: "19:00น.", slots: "42/48", mode: "Bermuda/Kalahari/Purgatory", reward: "สิทธิ์ซ้อมห้องพิเศษโปรลีก", status: "เปิดรับสมัคร" },
    { id: 2, name: "Free Fire Classic Scrim #99", time: "21:00น.", slots: "48/48", mode: "Bermuda เท่านั้น", reward: "เกียรติยศชุมชน + บทวิเคราะห์ฟอร์ม", status: "เต็มแล้ว" },
    { id: 3, name: "Midnight Rush Hour (Squad)", time: "23:15น.", slots: "15/24", mode: "Nexterra/Kalahari", reward: "XP ชุมชนสะสมอันดับ", status: "เปิดรับสมัคร" },
  ]);

  const [scrimRegistrationStatus, setScrimRegistrationStatus] = useState<Record<number, boolean>>({});
  const [selectedScrim, setSelectedScrim] = useState<typeof scrimList[0] | null>(null);

  // Community Modals
  const [activeModal, setActiveModal] = useState<"tour" | "coach" | "team" | null>(null);
  const [customTeamPost, setCustomTeamPost] = useState({
    name: "",
    role: "Rusher",
    kd: "3.50",
    times: "19:00 - 23:00 น.",
    motto: "",
  });
  const [teamPosts, setTeamPosts] = useState([
    { name: "Pro_SniperTh", role: "Sniper", kd: "4.82", times: "18:00 - 02:00 น.", motto: "เน้นยิงคมประคองทีม ดึงสกิลเป้าค้างสไตล์โปร" },
    { name: "SlayerX", role: "IGL / Captain", kd: "3.25", times: "20:00 - 00:00 น.", motto: "วางแผนคุมวงจังหวะสอง ไม่เน้นบวกมั่ว มีสลิงคอยหาตำแหน่ง" },
    { name: "Valkyrie_Ch", role: "Support", kd: "2.90", times: "19:00 - 23:00 น.", motto: "แจกระเบิดเวลา ชุบล้ม และยื้อแต้มได้ทุกสถานการณ์" }
  ]);



  // Technical stats list
  const stats: StatItem[] = [
    { value: "50,000+", label: "สมาชิกชุมชน", description: "รวมความสามัคคีและนักแข่งใน Discord ทั้ง 3 เซิร์ฟเวอร์หลัก" },
    { value: "200+", label: "ทีมตัวแทนไฟแรง", description: "ที่สร้างรากฐานสโมสร สังกัด และเข้าร่วมซ้อมแบบมืออาชีพ" },
    { value: "100+", label: "ทัวร์นาเมนต์สะสม", description: "แมตช์โดดร่มชิงเครดิต ชนะเลิศ และทัวร์สนับสนุนคอมมูนิตี้" },
    { value: "10+", label: "พาร์ทเนอร์ลีกสโมสร", description: "ทีมงานดูแลและแมวมองระดับโปรลีกลีกสูงสุดที่เฝ้าจับตา" },
  ];

  // Career Roadmap list with structural details
  const roadmapSteps: RoadmapStep[] = [
    {
      id: 1,
      stage: "Step 01 - Beginner",
      title: "เริ่มต้นเรียนรู้พื้นฐานเกม (Basic Foundation)",
      description: "ทำความเข้าใจกับการควบคุมตัวละคร ระบบอาวุธ และการตั้งค่านิ้ว/ความไวอย่างเป็นระบบที่สุด",
      role: "Casual Player",
      details: [
        "ฝึกปัดหน้าจอเพื่อล็อคเป้าเป้าค้าง (Auto-aim tracking)",
        "ศึกษาเมต้าความสามารถสกิลตัวละครยอดนิยม (เช่น ทัตสึยะ, อัลวาร์โร่, โฮเมอร์)",
        "ฝึกยิงปืนระยะกลางแบบเคาะจังหวะซิกแซกเพื่อรักษามุมมองกำบัง",
        "ศึกษาแมปพื้นฐาน (Bermuda & Kalahari) เส้นทางสลิงและจุดโดดดร่มสากล"
      ]
    },
    {
      id: 2,
      stage: "Step 02 - Amateur",
      title: "ฝึกซ้อมส่วนตัวและเล่น Scrim ทีมแบบกึ่งจริง",
      description: "เริ่มสร้างทีมเฉพาะกิจ แยกหน้าที่บทบาทตัวละคร และเริ่มซิมกิลด์ซ้อมในเซิฟเวอร์ชุมชนเป็นเวลา",
      role: "Active Scrimmer",
      details: [
        "ฝึกซ้อมการเล่นระบบ Scrim (แมตช์ซ้อมที่มีแรงกดดันของคะแนน)",
        "แบ่งบทบาทในทีมให้เสร็จสิ้น (IGL, 2 Rushers, 1 Sniper/Support)",
        "กำหนดคู่หูห้อยหัว/คุ้มกันเพื่อสลับหน้ากันชาร์จแคมป์ศัตรูอย่างเป็นทีม",
        "ฝึกซ้อมปาระเบิดเวลาหน่วงวินาที (Cooking Grenades) ให้เฉียบเป้า"
      ]
    },
    {
      id: 3,
      stage: "Step 03 - Semi-Pro",
      title: "เข้าร่วมทัวร์นาเมนต์เก็บคะแนนจริง (Real Tournament)",
      description: "ลงสนามแข่งขันผ่านชุมชนผู้เล่นระดับประเทศ เพื่อเสริมประวัติ ชาเลนจ์ และเรียนรู้วิธีการทำแต้มคิลที่กดดัน",
      role: "Challenger",
      details: [
        "วิเคราะห์ประเมินสายตาโดด (Parachute dropping path control) ไม่ทับซ้อนแผนสโมสรอื่น",
        "ฝึกซ้อมหมุนเคลื่อนตัวเลียบขอบวงขาว (Zone Edge Rotation) จังหวะสอง",
        "ทำสถิติทีมเก็บฟอร์มการจับเวลาและอัตราคิลเพื่อใช้ยื่นพอร์ต Esport Scout",
        "ฝึกแก้เกมเฉพาะหน้าเมื่อเพื่อนล้ม 2 คนในทีมเวิร์ก"
      ]
    },
    {
      id: 4,
      stage: "Step 04 - Pro Player",
      title: "เข้าทดสอบฝีมือและเข้าสังกัดทีมสโมสร (Esports Scout)",
      description: "ได้รับการแมวมอง ชักชวน หรือผ่านเกณฑ์คัดสรรเข้าเป็นส่วนหนึ่งของทีมแคลนชั้นนำระดับประเทศ",
      role: "Esports Signee",
      details: [
        "เซ็นสัญญาอย่างถูกต้องทางกฎหมายภายใต้การชี้แนะของผู้ปกครองและกฎกติกาการแข่ง",
        "รับตารางฝึกซ้อมเข้มข้นอย่างน้อยวันละ 6-8 ชั่วโมง (Aiming, Tactical layouts, Scrim reviews)",
        "เรียนรู้จิตวิทยากีฬา คลายเครียด และรักษาสภาพร่างกายหลังฝึกซ้อมลุยการแข่งขันยาวนาน",
        "สร้างภาพลักษณ์แบรนด์สตรีมเมอร์ควบคู่เพื่อดึงดูดผู้สนับสนุนและฐานแฟนคลับ"
      ]
    },
    {
      id: 5,
      stage: "Step 05 - Pro League",
      title: "ขึ้นสังเวียนลีกระดับสูงสุดชิงเกียรติยศชั้นยอด",
      description: "ขึ้นสู่การเวทีระดับเอเชีย ชิงแชมป์โลหะทอง ถ่ายทอดสดระดับสากล และเล่นเพื่อสร้างรายได้หลักล้านบาทไทย",
      role: "Championship Contender",
      details: [
        "คุมสติ นำเทคนิคขั้นสูง (Micro-positioning, Fast-Gloo-Wall cover) สตรีมโชว์คนทั้งภูมิภาค",
        "สื่อการเข้าคุมพื้นที่วงหลัก (Zone center control) เป็นวินาทีอย่างแนบเนียนเชิงวิเคราะห์ลึก",
        "เผชิญหน้าคู่ต่อสู้โปรทีมตัวท็อกจากสโมสรต่างชาติอย่างรอบคอบมีวินัย",
        "สร้างรากฐานอาชีพ Esports ที่ยั่งยืนสู่การเป็นโค้ช สตาฟฟ์ หรือผู้บรรยายระดับโปรในอนาคต"
      ]
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedState(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  // Mock scrim registration handler
  const handleRegisterScrim = (scrimId: number, scrimName: string) => {
    if (scrimRegistrationStatus[scrimId]) return;
    
    setScrimRegistrationStatus(prev => ({ ...prev, [scrimId]: true }));
    // Update slots mock
    setScrimList(prev => prev.map(s => {
      if (s.id === scrimId) {
        const [current, total] = s.slots.split("/").map(Number);
        if (current < total) {
          return { ...s, slots: `${current + 1}/${total}` };
        }
      }
      return s;
    }));
  };

  // Create a custom team recruit post
  const handlePostRecruit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTeamPost.name.trim()) return;

    const newPost = {
      name: customTeamPost.name,
      role: customTeamPost.role,
      kd: customTeamPost.kd,
      times: customTeamPost.times,
      motto: customTeamPost.motto || "พร้อมฝึกซ้อม ร่วมใจสร้างทีมลุยไปข้างหน้าด้วยกัน!",
    };

    setTeamPosts([newPost, ...teamPosts]);
    setCustomTeamPost({
      name: "",
      role: "Rusher",
      kd: "3.50",
      times: "19:00 - 23:00 น.",
      motto: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col font-sans selection:bg-yellow-500/30 selection:text-white">
      {/* Background Ambience Layer */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-yellow-500/5 via-transparent to-transparent pointer-events-none z-0"></div>
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-white/3 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse-slow"></div>
      <div className="absolute bottom-[30%] left-[5%] w-[350px] h-[350px] bg-yellow-500/2 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Header Container */}
      <Header />

      {/* Main Single Page Layout Container */}
      <main className="flex-1 pt-24 pb-16">

        {/* 1. Hero Section */}
        <section id="hero" className="relative overflow-hidden pt-16 pb-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          {/* Main Content */}
          <div className="space-y-8 z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-mono tracking-wider">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              <span>FREE FIRE ESPORTS PRO-TRACK PLATFORM</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15] font-display">
                <span className="block text-gray-500 text-xs font-bold tracking-[0.4em] uppercase mb-4">ROAD TO CHAMPIONSHIP</span>
                จากผู้เล่นธรรมดา<br/>
                <span className="gradient-text uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
                  สู่เส้นทางนักแข่งโปรลีก
                </span>
              </h1>
              
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                เว็บไซต์ที่รวบรวมทุกเส้นทางของนักแข่ง Free Fire ตั้งแต่เริ่มต้นจนถึงระดับมืออาชีพ 
                สนับสนุนผู้เล่นไทยให้มีมาตรฐาน พัฒนาทีมแข่ง ค้นหาเพื่อนพ้อง และต่อสายวิเคราะห์ข้อมูลด้วยระบบ AI อัจฉริยะก้าวไกล
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a 
                href="#roadmap" 
                className="px-8 py-4 bg-white text-black font-extrabold font-display uppercase tracking-widest text-sm hover:bg-gray-200 transition-all rounded-lg flex items-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.15)] group"
              >
                <span>เริ่มต้นเส้นทาง</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a 
                href="#community" 
                className="px-8 py-4 bg-[#141414] border border-white/10 hover:border-white/20 hover:bg-[#1C1C1CBF] text-white font-extrabold font-display uppercase tracking-widest text-sm transition-all rounded-lg flex items-center gap-2"
              >
                <span>เข้าดิสคอร์ด</span>
                <Users className="w-4 h-4 text-yellow-500" />
              </a>
            </div>
          </div>

        </section>





        {/* 3. Career Roadmap Section (Timeline) */}
        <section id="roadmap" className="py-20 bg-black/40 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="text-xs font-mono text-yellow-500 font-bold uppercase tracking-[0.4em] block">
                CAREER PATHWAY TIMELINE
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                แผนวิวัฒนาการ <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">เส้นทางดาวแข่ง</span>
              </h2>
              <p className="text-gray-400 text-sm">
                คลิกที่หัวข้อลำดับขั้นบันไดแต่ละขั้นตอนด้านล่างเพื่อศึกษารายละเอียดที่ผู้เล่นระดับโปรจำเป็นต้องประเมินและผ่านเกณฑ์คัดเลือก
              </p>
            </div>

            {/* Steps interactive timeline list */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Timeline selector step list */}
              <div className="lg:col-span-5 space-y-3">
                {roadmapSteps.map((step, idx) => {
                  const isActive = activeRoadmapIndex === idx;
                  return (
                    <button
                      key={step.id}
                      onClick={() => setActiveRoadmapIndex(idx)}
                      className={`w-full text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden flex items-center justify-between ${
                        isActive 
                          ? "bg-white/5 border-yellow-500/50 shadow-[0_0_20px_rgba(234,179,8,0.1)] translate-x-2" 
                          : "bg-[#111] border-white/5 hover:border-white/10 hover:bg-[#141414]"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          isActive 
                            ? "bg-yellow-500 text-black font-display font-black shadow-[0_0_15px_rgba(234,179,8,0.4)]" 
                            : "bg-zinc-800 text-gray-400"
                        }`}>
                          {step.id}
                        </div>
                        <div>
                          <p className={`text-[10px] font-bold font-mono uppercase tracking-wider ${isActive ? "text-yellow-400" : "text-gray-500"}`}>
                            {step.stage}
                          </p>
                          <h4 className="font-bold text-sm text-white mt-0.5">{step.title.split(" (")[0]}</h4>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "text-yellow-400 translate-x-1" : "text-gray-600"}`} />
                    </button>
                  );
                })}
              </div>

              {/* Detailed roadmap instructions panel based on selected index */}
              <div className="lg:col-span-7">
                <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 min-h-[400px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
                  {/* Glowing background inside card */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/2 rounded-full blur-[70px] pointer-events-none"></div>

                  <div className="space-y-6">
                    <div className="flex flex-wrap justify-between items-start gap-4 border-b border-white/5 pb-4">
                      <div>
                        <span className="px-2.5 py-0.5 bg-yellow-500 text-black text-[10px] font-bold uppercase rounded tracking-widest font-mono">
                          {roadmapSteps[activeRoadmapIndex].stage}
                        </span>
                        <h3 className="text-2xl font-black mt-2 font-display text-white">
                          {roadmapSteps[activeRoadmapIndex].title}
                        </h3>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono text-gray-500 block">ROLE DESIGNATION</span>
                        <span className="text-xs font-bold text-yellow-400 font-mono italic block mt-0.5">
                          {roadmapSteps[activeRoadmapIndex].role}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-gray-300 text-sm leading-relaxed font-semibold">
                        "{roadmapSteps[activeRoadmapIndex].description}"
                      </p>

                      <div className="space-y-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                          สาระสำคัญ & เช็คลิสต์ทักษะที่ต้องมี (Core Focus Checks):
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {roadmapSteps[activeRoadmapIndex].details.map((detail, dIdx) => (
                            <div key={dIdx} className="p-3 bg-white/2 rounded-lg border border-white/5 flex items-start space-x-3">
                              <ShieldCheck className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                              <span className="text-xs text-gray-300 leading-relaxed font-semibold">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>
        <section id="community" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono text-yellow-500 font-bold uppercase tracking-[0.4em] block">
              COOPERATIVE CHANNELS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
              ชุมชนสื่อสาร <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">ดิสคอร์ดเกม</span>
            </h2>
            <p className="text-gray-400 text-sm">
              เลือกดิสคอร์ดสากลที่เหมาะสมกับระดับทักษะและพฤติกรรมในเกมของท่าน เพื่อรับข่าวสาร สกิน ค้นพบเพื่อนร่วมตระกูล และลุยซ้อมโปรไลต์เรียลไทม์
            </p>
            
            {/* รวมทัวร์โดดร่ม Esports Brand Logo */}
            <div className="pt-6 flex justify-center select-none">
              <div className="inline-flex items-center space-x-3 bg-neutral-900/80 px-6 py-4 rounded-2xl border border-white/5 shadow-[0_0_30px_rgba(245,158,11,0.05)]">
                <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 via-amber-500 to-amber-600 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.2)] border border-yellow-300/10">
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent)]"></span>
                  <Trophy className="w-6 h-6 text-black animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-amber-600 uppercase font-display">
                    รวมทัวร์โดดร่ม
                  </span>
                  <span className="text-[10px] font-mono font-bold text-gray-500 tracking-[0.25em] uppercase -mt-0.5">
                    ESPORTS COMMUNITY HUBS
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-6">

            {/* Card 1: Discord 1 */}
            <div className="glass-panel rounded-2xl flex flex-col justify-between border-t-4 border-yellow-500 overflow-hidden shadow-2xl relative h-full group transition-all duration-300 hover:scale-[1.02]">
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono tracking-wider uppercase text-yellow-400 px-2 py-0.5 bg-yellow-500/10 rounded border border-yellow-500/20">
                      MAIN SQUAD
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    <h3 className="font-extrabold font-display text-lg tracking-wide text-white">ดิสคอร์ดรวมทัวร์โดดร่ม</h3>
                  </div>
                  
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                      <span>รบกวนเข้าร่วมและรวบรวมข่าวสารทัวร์นาเมนต์และคอมมูนิตี้คนเล่นเกม</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                      <span>แลกเปลี่ยนสกิน ค้นหาเพื่อนร่วมตระกูล และลุยซ้อมโปรไลต์ได้อย่างอิสระ</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setActiveModal("tour")}
                    className="w-full py-3 bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all rounded-lg flex items-center justify-center gap-2 animate-pulse-subtle"
                  >
                    <span>เข้าดิสคอร์ด</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-[10px] text-gray-500 text-center mt-2 font-mono">SERVER STATUS: ONLINE (24,300 active)</p>
                </div>
              </div>
            </div>

            {/* Card 2: Find Tournaments (Garena Official Esports) */}
            <div className="glass-panel rounded-2xl flex flex-col justify-between border-t-4 border-amber-500 overflow-hidden shadow-2xl relative h-full group transition-all duration-300 hover:scale-[1.02]">
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono tracking-wider uppercase text-amber-400 px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/20">
                      OFFICIAL PORTAL
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gamepad2 className="w-5 h-5 text-amber-500" />
                    <h3 className="font-extrabold font-display text-lg tracking-wide text-white">หาทัวร์ได้ที่นี่</h3>
                  </div>
                  
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      <span>ระบบทัวร์นาเมนต์และแมตช์การแข่งขันอย่างเป็นทางการของ Free Fire ประเทศไทย</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      <span>สมัครแข่งขันชิงชัยพอร์ตนักแข่งและเข้าร่วมกลุ่มโปรล่าสุดเพื่อขยับขยายฝีมือ</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2">
                  <a 
                    href="https://esports.freefire.in.th/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-amber-500 text-black text-xs font-black uppercase tracking-widest hover:bg-amber-400 transition-all rounded-lg flex items-center justify-center gap-2"
                  >
                    <span>ไปยังเว็บไซต์หาทัวร์</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-[10px] text-gray-500 text-center mt-2 font-mono">WEBSITE: esports.freefire.in.th</p>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* 5. Thailand Free Fire Esports Hall of Fame Achievements Section */}
        <section id="hall-of-fame" className="py-20 bg-gradient-to-b from-black/20 via-zinc-950/40 to-black scroll-mt-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="text-xs font-mono text-yellow-500 font-bold uppercase tracking-[0.4em] block">
                HALL OF FAME & WORLD DOMINANCE
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-display text-white">
                เกียรติยศระดับโลก <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">ตำนานทีมไทยเวทีนานาชาติ</span>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed font-semibold">
                เบื้องหลังชัยชนะอันเกรียงไกรของประเทศที่เป็นผู้ถือครองตำแหน่งสูงสุดของวงการโดดร่ม Free Fire 
                เจาะลึก 6 สุดยอดสโมสรขุนพลทัพไทยผู้คว้าสัญลักษณ์สูงสุดระดับแชมป์โลกอย่างเต็มรูปแบบและเป็นต้นแบบของการฝึกฝน
              </p>
            </div>

            {/* Champions Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 font-sans">
              
              {/* Card 1: Phoenix Force */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      FFWS Champions 2021
                    </span>
                    <Trophy className="w-5 h-5 text-yellow-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">Phoenix Force</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">EVOS Esports TH (Thailand Team)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    ราชาแห่งความเร็วและสถิติโลกที่โค่นล่มศัตรูทั้งหมดในวันเดียวในการแข่ง FFWS 2021 ณ ประเทศสิงคโปร์ แบบไร้รอยต่อ
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🏆</span>
                        <span className="text-gray-400 font-medium">กวาดไปถึง <strong className="text-white">4 Booyah</strong> ในรอบชิงชนะเลิศ เป็นสถิติประวัติศาสตร์โลกที่ยังไม่มีแคลนใดลบสถิตินี้ได้</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👑</span>
                        <span className="text-gray-400 font-medium">ทำแต้มสะสมทะลุ <strong className="text-white">113 คะแนน</strong> ถล่มห่างอันดับสองถึง 33 คะแนนแบบขาดลอยอย่างน่าทึ่ง</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">The Cruz</strong> คิงซิกฟีดกระโดดยิง คว้าตำแหน่ง MVP รอบแชมเปียนสุดเก่งกาจ</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Attack All Around */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      FFWS Champions 2022
                    </span>
                    <Award className="w-5 h-5 text-yellow-400" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">Attack All Around</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">AAA Esports (Thailand Team)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    ปาฏิหาริย์มังกรไทยฟื้นตื่นที่สร้างตำนานพลิกเกมปล้นชัยชนะวินาทีสุดท้ายในการแข่งระดับโลก ณ เกาะเซนโตซา
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🏆</span>
                        <span className="text-gray-400 font-medium">ทะยานไต่ขึ้นมาจาก <strong className="text-white">รอบ Play-ins</strong> ฝ่าฟันการทดสอบสู่การชิงถ้วยระดับสูงสุด</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🔥</span>
                        <span className="text-gray-400 font-medium">พลิกคะแนนแซงขึ้นนำทีม EVOS Phoenix คู่อริสากลร่วมชาติในแมตช์สุดท้ายอย่างสุดเดือดและเฉียบขาด</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">POONGOD</strong> ผู้เล่นอายุน้อยที่สร้างความจดจำด้วยฝีมือปิดเป้าและสาดสไนเปอร์เก็บแต้มนำพาชัย</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Buriram United */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      Esports Powerhouse TH
                    </span>
                    <Zap className="w-5 h-5 text-yellow-400" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">Buriram United</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">ปราสาทสายฟ้าตระกูลสากล (BRU)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    มหาอำนาจรักษาระบบความมีวินัยของประเทศไทย คว้ารางวัลท็อปชั้นนำของโลกเกือบทุกปี พร้อมทั้งกวาดแชมป์โปรลีกไทยลีกสูงสุด
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🛡️</span>
                        <span className="text-gray-400 font-medium">ยักษ์ใหญ่ครองตำแหน่ง <strong className="text-white">รองแชมป์แชมป์โลก FFWS</strong> 2 ฤดูกาลซ้อน นำเกียรติยศสะสมแต้มแร้งกิ้งโลกเด่นชัด</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🎯</span>
                        <span className="text-gray-400 font-medium">เป็นสโมสรรุ่นพี่ผู้สร้าง <strong className="text-white">ระบบ IGL (In-Game Leader)</strong> ระดับสากลเพื่อควบคุมการเข้าวงอย่างมีวินัยที่สุด</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">Wassana / FARE</strong> ผู้ดูแลจังหวะคุมปืน สอยแชมป์โปรลีกของไทย 5 สมัย</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: Team Falcons */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      EWC Champions 2024
                    </span>
                    <Trophy className="w-5 h-5 text-yellow-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">Team Falcons</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">แชมป์โลกมหากาฬ (FLCN)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    ยอดทีมเบอร์หนึ่งแห่งประวัติศาสตร์ Esports World Cup 2024 ณ ซาอุดีอาระเบีย กวาดชัยชนะระดับจักรวาลพร้อมเงินรางวัลมหาศาล
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👑</span>
                        <span className="text-gray-400 font-medium">ผงาดคว้าชัยชนะสูงสุดในรายการ <strong className="text-white">Esports World Cup 2024</strong> ณ กรุงริยาด ซาอุดีอาระเบีย</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🔥</span>
                        <span className="text-gray-400 font-medium">คว้าแชมป์ FFWS Southeast Asia 2024 2 สมัยซ้อน ตอกย้ำความเป็นราชาไร้พ่ายแห่งภูมิภาค</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">COCO / PETER</strong> แกนหลักระเบิดฟอร์มบ้าพลัง คุมจังหวะปะทะและการทำคิลท็อปเซิร์ฟ</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 5: All Gamers (AG) */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      FFWS Champions 2023
                    </span>
                    <Award className="w-5 h-5 text-yellow-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">All Gamers (AG)</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">ยอดขุนพลสยบโลก (AG Share)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    กษัตริย์ผู้พิชิตถ้วยรางวัล FFWS 2023 ในบ้านเกิดเมืองนอน ณ กรุงเทพฯ อย่างสง่าผ่าเผยด้วยการเล่นแผนที่ลึกซึ้งไม่มีใครเทียบได้
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🏆</span>
                        <span className="text-gray-400 font-medium">แชมป์เวิลด์ซีรีส์ <strong className="text-white">FFWS 2023</strong> โชว์ความนิ่งระเบิดศัตรูในรอบไฟนอลส์แบบถล่มทลาย</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">⚡</span>
                        <span className="text-gray-400 font-medium">สร้างระบบการเดินกลุ่มสี่คนบีบวงสุดสมบูรณ์แบบ ได้ใจปวงชนแฟนเกมโดดร่มทั่วภูมิภาค</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">DEW</strong> ราชาสังหารและเทพปืนเคาะคีย์บอร์ด คว้า MVP เวิลด์ซีรีส์มาครอบครอง</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 6: Twisted Minds (TWIS) */}
              <div className="glass-panel rounded-2xl flex flex-col justify-between border border-white/10 overflow-hidden shadow-2xl relative group transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-2">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/35 text-yellow-400 text-[10px] uppercase font-mono rounded font-bold">
                      SEA Elite Contender
                    </span>
                    <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-display text-white group-hover:text-yellow-400 transition">Twisted Minds</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">จอมทำลายล้างความมืด (TWIS)</p>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed font-semibold">
                    หนึ่งในสโมสรที่ดุดันและแข็งแกร่งที่สุดในระดับภูมิภาคเอเชียตะวันออกเฉียงใต้ ขึ้นชื่อเรื่องพลังไฟและการยิงที่ไม่มีวันถอยหลัง
                  </p>

                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">ผลงานประวัติศาสตร์ชิ้นเอก:</p>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">🛡️</span>
                        <span className="text-gray-400 font-medium">คว้าอันดับท็อปเทียร์ในเวทีนานาชาติรวมถึง <strong className="text-white">FFWS SEA</strong> ท้าชนทุกแคลนข้ามขีดจำกัดอย่างเกรงขาม</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">💥</span>
                        <span className="text-gray-400 font-medium">สไตล์สวิฟต์พุ่งชนโหด <strong className="text-white">Double-Rusher</strong> กวาดแต้มคิลเรียงแถวสุดน่ากลัว</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-yellow-500 mt-0.5 shrink-0">👤</span>
                        <span className="text-gray-400 font-medium"><strong className="text-yellow-400">Diamond / Getz</strong> ผู้นำสายลุยอ่านจังหวะเปิดและไล่เคลียร์ตึกระดับพระกาฬ</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Total Milestones Records Grid */}
            <div className="mt-16 p-8 glass-panel rounded-2xl border border-white/5 bg-white/2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[90px] pointer-events-none"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center space-x-2 text-yellow-500">
                    <TrendingUp className="w-5 h-5 animate-bounce" />
                    <span className="text-xs font-mono tracking-widest font-bold uppercase">Thailand Dominion Records</span>
                  </div>
                  <h3 className="text-2xl font-black font-display text-white">บันทึกสถิติอันดับหนึ่งโดยทีมสากล</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    สถิติความเป็นเลิศของระบบซ้อมโดดพรางตัวและยิงที่เหนือชั้นจากนักกีฬาประเทศไทย ทำให้ผู้เล่นไทยมีทักษะสัญชาตญาณที่เป็นที่ยอมรับชั้นนำทั่วเอเชีย
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-l border-white/5 pl-0 lg:pl-8">
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                    <span className="text-2xl font-black text-yellow-400 font-display block">2 แชมป์โลกซ้อน</span>
                    <p className="text-xs text-white font-bold">FFWS 2021 & 2022</p>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">ประเทศไทยผูกขาดคว้าแชมป์สูงสุดสองซีรีส์ติดต่อกันอย่างไร้พ่ายพังทลาย</p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                    <span className="text-2xl font-black text-yellow-400 font-display block">4 Booyahs</span>
                    <p className="text-xs text-white font-bold">ในเวทีรอบชิงวันเดียว</p>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">สร้างผลงานโดย Phoenix Force ณ ตัวแทนประวัติศาสตร์สากลที่ยังยากหาคนเทียบ</p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                    <span className="text-2xl font-black text-yellow-400 font-display block">ท็อปการส่งออก</span>
                    <p className="text-xs text-white font-bold">นักกีฬาระดับมืออาชีพ</p>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">นักกีฬาไทยหลายสังกัดได้รับการทาบทามจากสโมสรต่างแดน (เวียดนาม, อินโด, ตะวันออกกลาง)</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>




      </main>

      {/* 7. Footer Segment with links */}
      <footer className="bg-black border-t border-white/5 py-12 text-center md:text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-8 mb-8">
            {/* Logo bottom */}
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <div className="w-6 h-6 bg-gradient-to-br from-white to-gray-500 rounded-sm transform rotate-45"></div>
                <span className="text-lg font-black tracking-tight uppercase">รวมทัวร์โดดร่ม</span>
              </div>
              <p className="text-xs text-gray-500 max-w-sm">
                สร้างเพื่อสนับสนุนและผลักดันนักแข่ง Free Fire ไทยสู่ระดับโปรลีกอย่างถูกต้อง เป็นธรรม และมีความรู้พื้นฐานสากล
              </p>
            </div>

            {/* Menu Links */}
            <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-widest text-gray-400">
              <a href="#hero" className="hover:text-white transition">หน้าแรก</a>
              <a href="#roadmap" className="hover:text-white transition">เส้นทางนักแข่ง</a>
              <a href="#hall-of-fame" className="hover:text-white transition">ผลงานระดับโลก</a>
              <a href="#community" className="hover:text-white transition">ดิสคอร์ดชุมชน</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-gray-500">
            <p>© 2026 รวมทัวร์โดดร่ม. All Rights Reserved. จัดการระบบเพื่อสนับสนุน Free Fire Thailand</p>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 font-medium">พัฒนาโดย WGRM</span>
            </div>
          </div>

        </div>
      </footer>

      {/* MODAL 1: รวมทัวร์ Discord details modal */}
      {activeModal === "tour" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-lg rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex items-center space-x-3 text-yellow-500">
                <Trophy className="w-6 h-6" />
                <h3 className="text-xl font-bold font-display text-white">เซิร์ฟเวอร์ดิสคอร์ด: รวมทัวร์โดดร่ม</h3>
              </div>

              <div className="space-y-3 text-xs text-gray-300">
                <p className="leading-relaxed">
                  นี่คือช่องคอมมูนิตี้ศูนย์กลางที่ทุกสโมสร คณะ หรือแคลนเข้ามาปักหมุดข่าวสาร ท่านสามารถคัดลอกรหัสเข้าห้องทอยเต๋า หรือลิงก์อินวิเตชั่นไปเปิดใช้งานได้ถนัดตา
                </p>

                <div className="p-4 bg-white/2 rounded-lg border border-white/5 space-y-3">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">Discord Invitation Link</p>
                  <div className="flex items-center justify-between gap-2 bg-black/40 p-2.5 rounded border border-white/5 font-mono text-[11px]">
                    <a 
                      href="https://discord.gg/znf7hQ6BJY" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-yellow-400 hover:underline select-all"
                    >
                      discord.gg/znf7hQ6BJY
                    </a>
                    <button 
                      onClick={() => handleCopy("https://discord.gg/znf7hQ6BJY", "link-tour")}
                      className="p-1 px-2.5 bg-yellow-500 text-black text-[10px] font-black rounded hover:bg-yellow-400 transition"
                    >
                      {copiedState["link-tour"] ? "คัดลอกแล้ว!" : "คัดลอก"}
                    </button>
                  </div>

                  <a 
                    href="https://discord.gg/znf7hQ6BJY" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold text-xs transition duration-200"
                  >
                    <span>คลิกเพื่อเข้าร่วมดิสคอร์ด</span>
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setActiveModal(null)}
                  className="w-full py-3 bg-[#222] hover:bg-[#333] transition-colors rounded-lg text-xs font-bold text-center text-white"
                >
                  ปิดหน้าต่างนี้
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Discord 2 Coach details modal */}
      {activeModal === "coach" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-lg rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex items-center space-x-3 text-emerald-400">
                <Zap className="w-6 h-6" />
                <h3 className="text-xl font-bold font-display text-white">เซิร์ฟเวอร์ดิสคอร์ด: สอนนักแข่งสีกรณี</h3>
              </div>

              <div className="space-y-4 text-xs text-gray-300">
                <p className="leading-relaxed">
                  เรียนรู้เคล็ดลับเจาะลึกฟรีกับโค้ชโปรลีกแคลนไทยชั้นนำ รับไฟล์ PDF แบล็คแคมป์วิเคราะห์จุดพรางตบนแผนที่ Kalahari และฝึกซ้อมสายตาเพรียวกระโดด
                </p>

                <div className="p-4 bg-white/2 rounded-lg border border-white/5 space-y-2">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Guild invite invitation</p>
                  <div className="flex items-center justify-between gap-2 bg-black/40 p-2.5 rounded border border-white/5 font-mono text-[11px]">
                    <span className="text-emerald-400 select-all">discord.gg/ff-esports-school</span>
                    <button 
                      onClick={() => handleCopy("https://discord.gg/ff-esports-school", "link-coach")}
                      className="p-1 px-2.5 bg-emerald-500 text-black text-[10px] font-black rounded hover:bg-emerald-400 transition"
                    >
                      {copiedState["link-coach"] ? "คัดลอกด้วย!" : "คัดลอก"}
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <p className="font-bold text-white mb-1">💡 Pro Tips - ส่องกล้องคุมปืน:</p>
                  <span className="text-gray-300 font-semibold leading-relaxed block">
                    พยายามใช้ปืนประเภท AC80 หรือ Woodpecker ในการยิงจังหวะสลับสลิง เพื่อรักษาสมดุลแรงสั่นและเก็บคู่ต่อสู้จากที่สูงได้คล่องมือมากยิ่งขึ้น!
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setActiveModal(null)}
                  className="w-full py-3 bg-[#222] hover:bg-[#333] transition-colors rounded-lg text-xs font-bold text-center text-white"
                >
                  ย้อนกลับสู่หน้าแรก
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Discord 3 Recruit Finder & Post recruitment (Interactive custom form) */}
      {activeModal === "team" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left Column Form */}
              <div className="md:col-span-5 space-y-4 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                <div className="flex items-center space-x-2 text-purple-400">
                  <Gamepad2 className="w-5 h-5" />
                  <h3 className="text-base font-bold font-display text-white">ลงทะเบียนประวัติหาทีม</h3>
                </div>

                <p className="text-[11px] text-gray-500">กรอกข้อมูลด่วนของตัวท่าน เพื่อแสดงรายชื่อไว้บนแผงบอร์ดหน้าเว็บให้พาร์ทเนอร์มาแมวมอง</p>

                <form onSubmit={handlePostRecruit} className="space-y-3 font-mono text-xs text-left">
                  <div>
                    <label className="block text-[10px] text-gray-400 mb-1">ชื่อสั้น / นามปากกาในเกม:</label>
                    <input 
                      required
                      type="text" 
                      value={customTeamPost.name}
                      onChange={(e) => setCustomTeamPost({ ...customTeamPost, name: e.target.value })}
                      placeholder="เช่น Pro_MaxTH" 
                      className="w-full bg-[#181818] border border-white/10 p-2 rounded text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-gray-400 mb-1">ตำแหน่งในแผน:</label>
                      <select 
                        value={customTeamPost.role}
                        onChange={(e) => setCustomTeamPost({ ...customTeamPost, role: e.target.value })}
                        className="w-full bg-[#181818] border border-white/10 p-2 rounded text-white"
                      >
                        <option value="Rusher">Rusher</option>
                        <option value="Sniper">Sniper</option>
                        <option value="IGL">IGL / Captain</option>
                        <option value="Support">Support</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 mb-1">อัตรา K/D สากล:</label>
                      <input 
                        required
                        type="text" 
                        value={customTeamPost.kd}
                        onChange={(e) => setCustomTeamPost({ ...customTeamPost, kd: e.target.value })}
                        placeholder="เช่น 3.50" 
                        className="w-full bg-[#181818] border border-white/10 p-2 rounded text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-400 mb-1">ช่วงเวลาลงใจซ้อม:</label>
                    <input 
                      required
                      type="text" 
                      value={customTeamPost.times}
                      onChange={(e) => setCustomTeamPost({ ...customTeamPost, times: e.target.value })}
                      placeholder="เช่น 19:00 - 23:00 น." 
                      className="w-full bg-[#181818] border border-white/10 p-2 rounded text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-400 mb-1">คติ / จุดเด่นส่วนบุคคล:</label>
                    <textarea 
                      value={customTeamPost.motto}
                      onChange={(e) => setCustomTeamPost({ ...customTeamPost, motto: e.target.value })}
                      maxLength={70}
                      placeholder="เน้นตั้งรับไว สื่อสารคม ไม่ดื้อ หรือยิงคม..." 
                      className="w-full bg-[#181818] border border-white/10 p-2 rounded text-white h-14 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2 bg-purple-600 text-white font-bold rounded hover:bg-purple-500 transition text-[11px]"
                  >
                    + ประกาศรายชื่อขึ้นบอร์ด
                  </button>
                </form>
              </div>

              {/* Right Column Recruitment Feed */}
              <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">บอร์ดสปอตไลท์หาทีมช่วงชิงแชมป์</h4>
                  <p className="text-[10px] text-gray-500">นี่คือรายชื่อนักแข่งไทยที่จดทะเบียนหาสโมสรสแครมล่าคะแนน</p>
                </div>

                <div className="space-y-2 flex-1 overflow-y-auto max-h-[250px] pr-2">
                  {teamPosts.map((post, pIdx) => (
                    <div key={pIdx} className="p-3 bg-white/2 rounded-lg border border-white/5 space-y-1 text-xs">
                      <div className="flex justify-between items-center text-[10px] font-mono text-purple-400">
                        <span className="font-bold text-white">{post.name}</span>
                        <span>{post.times}</span>
                      </div>
                      <div className="flex justify-between text-[11px] py-1 border-b border-white/5 text-gray-400">
                        <span>ตำแหน่ง: <strong className="text-white">{post.role}</strong></span>
                        <span>K/D: <strong className="text-yellow-400">{post.kd}</strong></span>
                      </div>
                      <p className="text-[11px] text-gray-300 italic">"{post.motto}"</p>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20 text-[10px] leading-relaxed text-purple-300">
                  <span className="font-bold">ลิงก์ร่วมชุมชนดิสคอร์ด:</span> <a href="https://discord.gg/ff-lfg-thai" className="underline font-bold text-white hover:text-purple-400">discord.gg/ff-lfg-thai</a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

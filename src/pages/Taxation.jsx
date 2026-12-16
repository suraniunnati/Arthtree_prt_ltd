import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Receipt, FileText, Calculator, ShieldCheck, ArrowRight, CheckCircle2, TrendingUp, X, LoaderCircle, Send } from "lucide-react";

function EnquiryModal({ category, services, selected, open, onClose }) {
  const [form, setForm] = useState({ name: "", number: "", email: "", city: "", assistanceOption: selected, applicantType: "", preferredTime: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => setForm((f) => ({ ...f, assistanceOption: selected })), [selected]);
  const input = "w-full rounded-xl border border-white/15 bg-[#0B2239] px-4! py-3! text-white outline-none placeholder:text-gray-500 focus:border-[#D6B56F]";
  const submit = async (e) => {
    e.preventDefault(); setSending(true); setStatus("");
    const scriptURL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
    try {
      if (scriptURL.includes("PASTE_YOUR")) throw new Error("Add your Google Apps Script Web App URL first.");
      await fetch(scriptURL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" }, body: new URLSearchParams({ ...form, serviceCategory: category }).toString() });
      setStatus("Your enquiry has been sent. Our team will contact you soon.");
    } catch (err) { setStatus(err.message || "Unable to send. Please try again."); }
    finally { setSending(false); }
  };
  return <AnimatePresence>{open && <motion.div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/75 p-4! backdrop-blur-md" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <motion.div initial={{opacity:0,y:30,scale:.96}} animate={{opacity:1,y:0,scale:1}} className="relative my-6! w-full max-w-2xl rounded-3xl border border-[#C9A45C]/30 bg-[#071629] p-6! shadow-2xl md:p-9!">
      <button type="button" onClick={onClose} className="absolute right-5 top-5 rounded-full border border-white/15 p-2! text-gray-300"><X size={20}/></button>
      <p className="text-sm font-semibold tracking-[3px] text-[#D6B56F]">{category.toUpperCase()} ENQUIRY</p>
      <h2 className="mt-3! pr-8! text-2xl font-bold md:text-3xl">Get {category} Assistance</h2>
      <p className="mt-2! text-gray-400">Share your details and our team will get in touch.</p>
      <form onSubmit={submit} className="mt-7! grid gap-4 sm:grid-cols-2">
        <input className={input} name="name" placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
        <input className={input} name="number" type="tel" pattern="[0-9+\\-\\s]{10,15}" placeholder="Mobile Number" value={form.number} onChange={e=>setForm({...form,number:e.target.value})} required/>
        <input className={input} name="email" type="email" placeholder="Email Address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
        <input className={input} name="city" placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} required/>
        <select className={input} value={form.assistanceOption} onChange={e=>setForm({...form,assistanceOption:e.target.value})} required><option value="">Select {category} Service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}</select>
        <select className={input} value={form.applicantType} onChange={e=>setForm({...form,applicantType:e.target.value})} required><option value="">You are a...</option>{["Individual","Salaried","Self-employed","Business Owner","Company","Other"].map(x=><option key={x}>{x}</option>)}</select>
        <select className={`${input} sm:col-span-2`} value={form.preferredTime} onChange={e=>setForm({...form,preferredTime:e.target.value})} required><option value="">Preferred Time to Call</option>{["Morning (9 AM - 12 PM)","Afternoon (12 PM - 4 PM)","Evening (4 PM - 7 PM)"].map(x=><option key={x}>{x}</option>)}</select>
        <textarea className={`${input} min-h-24 sm:col-span-2`} placeholder="Tell us briefly about your requirement..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
        {status && <p className="sm:col-span-2 text-sm text-[#D6B56F]" role="status">{status}</p>}
        <button disabled={sending} className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-6! py-4! font-bold text-[#071629] disabled:opacity-60">{sending?<><LoaderCircle size={19} className="animate-spin"/> Sending...</>:<><Send size={18}/> Submit Enquiry</>}</button>
      </form>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

const services = [
 {icon:FileText,title:"Income Tax Return",desc:"Guidance for individual and business income tax return filing."},
 {icon:Receipt,title:"GST Registration",desc:"Support with GST registration and documentation."},
 {icon:Calculator,title:"GST Return Filing",desc:"Organized GST return preparation and filing assistance."},
 {icon:TrendingUp,title:"Tax Planning",desc:"Plan your taxes with a better understanding of applicable rules."},
 {icon:ShieldCheck,title:"Business Taxation",desc:"Tax compliance guidance for growing businesses."},
 {icon:FileText,title:"Tax Consultation",desc:"Understand your tax responsibilities with professional guidance."}
];
export default function Taxation(){
 const [selected,setSelected]=useState(""); const [loading,setLoading]=useState(false); const [formOpen,setFormOpen]=useState(false);
 const enquire=(s)=>{setSelected(s.title);setLoading(true);window.setTimeout(()=>{setLoading(false);setFormOpen(true)},1300)};
 return <main className="relative min-h-screen overflow-hidden bg-[#071629] text-white">
  <video autoPlay muted loop playsInline className="fixed inset-0 z-0 h-full w-full object-cover"><source src="/background.mp4" type="video/mp4"/></video><div className="fixed inset-0 z-[1] bg-[#071629]/90"/>
  <div className="relative z-10">
   <section className="relative flex items-center px-6! py-30! md:px-16!"><div className="mx-auto grid items-center gap-12 md:grid-cols-2">
    <motion.div initial={{opacity:0,x:-50}} animate={{opacity:1,x:0}} transition={{duration:.8}}><span className="mb-5! inline-block rounded-full border border-[#C9A45C]/50 px-5! py-2! text-sm text-[#D6B56F]">TAXATION SERVICES</span><h1 className="text-4xl font-bold leading-tight md:text-6xl">Smart Tax Planning.<span className="block text-[#D6B56F]">Better Financial Future.</span></h1><p className="mt-6! max-w-xl text-lg leading-8 text-gray-300">Simplify your tax responsibilities with reliable taxation, GST and compliance guidance for individuals and businesses.</p><Link to="/contact" className="mt-8! inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7! py-4! font-semibold text-[#071629] transition hover:bg-white">Get Tax Assistance <ArrowRight size={20}/></Link></motion.div>
    <motion.div initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} transition={{duration:1}}><div className="rounded-3xl border border-[#C9A45C]/30 bg-white/5 p-8! shadow-2xl backdrop-blur-xl"><Receipt size={65} className="mb-6! text-[#D6B56F]"/><h2 className="text-3xl font-semibold">Stay Compliant</h2><p className="mt-4! leading-7 text-gray-300">Keep your tax records organized and understand your filing requirements with structured professional support.</p><div className="mt-8! space-y-4!">{["Income tax guidance","GST support","Business compliance"].map(x=><div key={x} className="flex items-center gap-3 text-gray-200"><CheckCircle2 className="text-[#D6B56F]" size={20}/> {x}</div>)}</div></div></motion.div>
   </div></section>
   <section className="px-6! md:px-16!"><div className="mx-auto"><div className="mb-14! text-center"><p className="font-semibold tracking-[4px] text-[#D6B56F]">OUR SERVICES</p><h2 className="mt-4! text-3xl font-bold md:text-5xl">Complete Taxation Solutions</h2><p className="mx-auto mt-5! text-gray-400">Practical support for your personal and business taxation needs.</p></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((s,i)=>{const Icon=s.icon;return <motion.div key={s.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="group rounded-2xl border border-white/10 bg-white/5 p-8! backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-[#C9A45C]/60"><Icon size={38} className="text-[#D6B56F] transition group-hover:scale-110"/><h3 className="mt-6! text-xl font-semibold">{s.title}</h3><p className="mt-3! leading-7 text-gray-400">{s.desc}</p><button onClick={()=>enquire(s)} className="mt-6! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5! py-3! font-semibold text-[#071629] transition hover:bg-white">Enquire Now <ArrowRight size={17}/></button></motion.div>})}</div></div></section>
   <section className="flex items-center justify-center px-6! py-24! md:px-16!"><div className="mx-auto max-w-6xl rounded-3xl border border-[#C9A45C]/30 bg-[#C9A45C]/10 p-10! text-center"><h2 className="text-3xl font-bold md:text-4xl">Need Help With Your Taxes?</h2><p className="mx-auto mt-4! max-w-2xl text-gray-300">Connect with our team to understand the right taxation support for your requirements.</p><Link to="/contact" className="mt-8! inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8! py-4! font-semibold text-[#071629]">Contact Us <ArrowRight size={20}/></Link></div></section>
  </div>
  <AnimatePresence>{loading&&<motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#061426]/95 backdrop-blur-xl" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><div className="relative flex h-40 w-40 items-center justify-center">{[0,1,2].map(n=><motion.span key={n} className="absolute rounded-full border border-[#D6B56F]/70" initial={{width:70,height:70,opacity:.8}} animate={{width:155,height:155,opacity:0}} transition={{duration:1.5,repeat:Infinity,delay:n*.4}}/>)}<motion.div animate={{scale:[1,1.12,1],rotate:[0,8,-8,0]}} transition={{duration:1.1,repeat:Infinity}}>{(()=>{const I=services.find(s=>s.title===selected)?.icon||Receipt;return <I size={58} className="text-[#D6B56F]"/>})()}</motion.div></div><p className="mt-8! text-xl font-semibold">Preparing Your Enquiry</p><p className="mt-2! text-gray-400">{selected}</p></motion.div>}</AnimatePresence>
  <EnquiryModal category="Taxation" services={services} selected={selected} open={formOpen} onClose={()=>setFormOpen(false)}/>
 </main>;
}

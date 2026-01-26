import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Play, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#0B0F14]">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-accent/20 blur-[100px] rounded-full" />
      </div>

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10">

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-xs font-medium">
          <Sparkles className="w-3 h-3" />
          <span>الجيل القادم من الذكاء الاصطناعي للفيديو</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 max-w-4xl leading-tight">
          حول خيالك إلى
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
             واقع سينمائي 8K
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          منصة متكاملة لتوليد الفيديو بالذكاء الاصطناعي مع دعم كامل للهجة السعودية.
          حوّل النصوص والصور إلى تجارب بصرية مذهلة في دقائق.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/studio">
            <Button variant="gradient" size="lg" className="rounded-full px-8 gap-2">
              <Play className="w-4 h-4 fill-current" />
              ابدأ الآن مجاناً
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="rounded-full px-8 border-gray-700 hover:bg-gray-800">
            شاهد العرض التعريفي
          </Button>
        </div>

        {/* Stats / Social Proof */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center opacity-70">
          <div>
            <h4 className="text-3xl font-bold text-white">8K</h4>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">جودة فائقة</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-white">100%</h4>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">دقة اللهجة السعودية</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-white">5m+</h4>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">مدة الفيديو</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-white">0s</h4>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">وقت الانتظار</p>
          </div>
        </div>
      </main>
    </div>
  );
}

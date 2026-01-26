import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/studio/Sidebar";
import { MainContent } from "@/components/studio/MainContent";

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* Main Content (Order dependent on RTL: In RTL, first child is Right? No, Flex row starts from Right in RTL)
            Wait, in dir="rtl", flex-direction: row means item 1 is on the Right.
            Sidebar should be on the Right?
            The screenshot shows Sidebar on the Right.
            So Sidebar should be the *first* child in the flex container if dir="rtl".
        */}

        {/* But wait, usually we want Sidebar on the right.
            If I put Sidebar first, it appears on the Right.
            MainContent second, it appears on the Left.
            This matches the screenshot (Sidebar on Right).
        */}
        <Sidebar />
        <MainContent />
      </div>
    </div>
  );
}

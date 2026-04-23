import { ImageComparisonSlider } from "@/src/components/ui/image-comparison-slider-horizontal";

export default function ImageComparisonSliderDemo() {
  return (
    <div className="w-full max-w-4xl mx-auto p-12 bg-zinc-950 min-h-screen flex items-center justify-center">
      <div className="rounded-2xl border border-zinc-800 overflow-hidden aspect-[16/9] shadow-2xl relative shadow-[#CCFF00]/10">
        <ImageComparisonSlider
          leftImage="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1400&auto=format&fit=crop&sat=-100"
          rightImage="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1400&auto=format&fit=crop"
          altLeft="A focused athlete 'before' (B&W)"
          altRight="The same athlete 'after' (Vibrant Color)"
        />
        <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded text-[10px] font-black uppercase text-white pointer-events-none">Before</div>
        <div className="absolute top-4 right-4 bg-[#CCFF00] px-3 py-1 rounded text-[10px] font-black uppercase text-black pointer-events-none">After</div>
      </div>
    </div>
  );
}

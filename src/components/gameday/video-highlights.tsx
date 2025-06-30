import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle } from 'lucide-react';

const highlights = [
  { id: 1, title: "Mahomes to Rice for 65-yd TD!", player: "Patrick Mahomes", time: "2:34 Q2", image: 'https://placehold.co/600x400.png' },
  { id: 2, title: "McCaffrey breaks loose for a 40-yd run", player: "C. McCaffrey", time: "10:12 Q1", image: 'https://placehold.co/600x400.png' },
  { id: 3, title: "Tyreek Hill Mosses Defender in Endzone", player: "Tyreek Hill", time: "0:55 Q3", image: 'https://placehold.co/600x400.png' },
]

export function VideoHighlights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary tracking-wide">VIDEO HIGHLIGHTS</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {highlights.map((highlight) => (
             <div key={highlight.id} className="flex items-center gap-4 group cursor-pointer">
              <div className="relative rounded-lg overflow-hidden w-28 h-16">
                <Image src={highlight.image} alt={highlight.title} layout="fill" objectFit="cover" data-ai-hint="football highlight" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <PlayCircle className="h-8 w-8 text-white/80 group-hover:text-white transition-colors" />
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold group-hover:text-primary transition-colors">{highlight.title}</p>
                <p className="text-sm text-muted-foreground">{highlight.player} • {highlight.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

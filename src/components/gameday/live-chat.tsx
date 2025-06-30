"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Sparkles, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Team } from "@/lib/types";
import { handleGenerateTrashTalk } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

const initialMessages = [
  { user: "Social Sam", avatar: "SS", text: "CMC is just unfair lol", time: "2:35 PM" },
  { user: "Analytical Amy", avatar: "AA", text: "Told you that matchup was prime for him. His grade this week will be 99.", time: "2:36 PM" },
  { user: "Commissioner Chris", avatar: "CC", text: "Unreal touchdown by Hill!", time: "2:40 PM" },
  { user: "Invested Ian", avatar: "II", text: "My team is getting crushed.", time: "2:41 PM" },
  { user: "Social Sam", avatar: "SS", text: "You should have started the other guy! 😂", time: "2:42 PM" },
];

type Message = {
  user: string;
  avatar: string;
  text: string;
  time: string;
};

interface LiveChatProps {
    team1: Team;
    team2: Team;
}

export function LiveChat({ team1, team2 }: LiveChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newMessage: Message = {
        user: "Analytical Amy", // Hardcoded for now
        avatar: "AA",
        text: inputValue,
        time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }).format(new Date()),
      };
      setMessages([...messages, newMessage]);
      setInputValue("");
    }
  };

  const handleAiTrashTalk = async () => {
    setIsAiLoading(true);
    try {
        const winningTeam = team1.score > team2.score ? team1 : team2;
        const losingTeam = team1.score > team2.score ? team2 : team1;

        const response = await handleGenerateTrashTalk({
            winningTeamName: winningTeam.owner,
            losingTeamName: losingTeam.owner,
            winningScore: winningTeam.score,
            losingScore: losingTeam.score,
        });

        const newMessage: Message = {
            user: "AI Commissioner",
            avatar: "🤖",
            text: response.trashTalk,
            time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }).format(new Date()),
        };
        setMessages(prev => [...prev, newMessage]);

    } catch (error) {
        console.error("Error generating trash talk:", error);
        toast({
            variant: "destructive",
            title: "Trash Talk Failed",
            description: "The AI could not generate trash talk at this time.",
        });
    } finally {
        setIsAiLoading(false);
    }
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  return (
    <Card className="flex flex-col h-[500px]">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary tracking-wide">LEAGUE CHAT</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
        <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={msg.avatar === '🤖' ? 'bg-accent/50' : ''}>{msg.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold text-muted-foreground">{msg.user}</span>
                    <span className="text-xs text-muted-foreground/70 ml-2">{msg.time}</span>
                  </p>
                  <p className="text-card-foreground">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            placeholder="Trash talk here..."
            className="flex-1"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
           <Button type="button" size="icon" variant="ghost" onClick={handleAiTrashTalk} disabled={isAiLoading}>
            {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-primary" />}
            <span className="sr-only">Generate AI Trash Talk</span>
          </Button>
          <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

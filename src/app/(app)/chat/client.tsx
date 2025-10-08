
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CornerDownLeft, Loader2, User, Bot, Music, Play, Pause } from "lucide-react";
import { emotionalSupportChatbot } from "@/ai/flows/emotional-support-chatbot-flow";
import { generateMusic } from "@/ai/flows/music.flow";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const chatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type ChatFormValues = z.infer<typeof chatSchema>;

type Message = {
  role: "user" | "bot";
  text: string;
};

export function ChatClient() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicUrl, setMusicUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    async function fetchMusic() {
      try {
        const result = await generateMusic();
        setMusicUrl(result.media);
      } catch (error) {
        console.error("Failed to load music:", error);
      }
    }
    fetchMusic();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  useEffect(() => {
    if (audioRef.current) {
        if (isMusicPlaying) {
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        } else {
            audioRef.current.pause();
        }
    }
  }, [isMusicPlaying, musicUrl]);

  async function onSubmit(data: ChatFormValues) {
    setIsLoading(true);
    const userMessage: Message = { role: "user", text: data.message };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const result = await emotionalSupportChatbot({ message: data.message });
      const botMessage: Message = { role: "bot", text: result.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error with chatbot:", error);
      toast({
        title: "Error",
        description: "The chatbot is currently unavailable. Please try again later.",
        variant: "destructive",
      });
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  return (
    <Card className="flex-1 flex flex-col relative">
       {musicUrl && <audio ref={audioRef} src={musicUrl} loop />}
      <div className="absolute top-4 right-4 z-10">
        <Button onClick={toggleMusic} variant="outline" size="icon" aria-label="Toggle Music">
          {isMusicPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>
      <CardContent className="flex-1 flex flex-col p-4 md:p-6">
        <ScrollArea className="flex-1 mb-4 pr-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <div className="relative mb-4">
                  <Avatar className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center relative shadow-lg">
                    <Bot className="w-8 h-8" />
                    <Music className="w-5 h-5 absolute -bottom-1 -right-1 text-white bg-accent p-1 rounded-full" />
                  </Avatar>
                </div>
                <p className="text-lg font-medium text-foreground">I'm OncoBot, your emotional support companion.</p>
                <p>Feel free to share what's on your mind. How are you feeling today?</p>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-start gap-3",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === "bot" && (
                    <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center relative shadow-md">
                      <Bot className="w-5 h-5" />
                      <Music className="w-3 h-3 absolute -bottom-1 -right-1 text-white bg-accent p-0.5 rounded-full" />
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "p-3 rounded-lg max-w-xs md:max-w-md lg:max-w-lg shadow-sm",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <p className="whitespace-pre-wrap">{message.text}</p>
                  </div>
                  {message.role === "user" && (
                    <Avatar className="w-8 h-8 shadow-sm">
                      <AvatarFallback>
                        <User className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                   <Bot className="w-5 h-5"/>
                </Avatar>
                <div className="p-3 rounded-lg bg-muted flex items-center gap-2 shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="relative mt-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Type your message here..."
                        className="pr-16"
                        rows={2}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            form.handleSubmit(onSubmit)();
                          }
                        }}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute top-1/2 right-3 -translate-y-1/2"
                disabled={isLoading}
              >
                <CornerDownLeft className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}

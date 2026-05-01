import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Send, Bot, User, Loader2, Handshake } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

type Message = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ura-consultant`;

const quickQuestions = [
  "What documents do I need to import electronics from China?",
  "Calculate duty on a 2020 Toyota Land Cruiser",
  "How long does customs clearing take at Entebbe?",
  "What items are prohibited from importing to Uganda?",
  "Explain the ASYCUDA World system",
  "What is the duty rate on textiles and clothing?",
];

const cargoTypes = ["General Goods", "Electronics", "Vehicles & Auto Parts", "Textiles & Clothing", "Machinery & Equipment", "Personal Effects"];

const UraConsultantChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "", cargo_type: "", route: "China to Uganda", urgency: "soon" });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const streamChat = async (allMessages: Message[]) => {
    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify({ messages: allMessages }),
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: "Request failed" }));
      throw new Error(err.error || `Error ${resp.status}`);
    }

    if (!resp.body) throw new Error("No response body");

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let assistantContent = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
        let line = buffer.slice(0, newlineIndex);
        buffer = buffer.slice(newlineIndex + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (!line.startsWith("data: ")) continue;
        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;
        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            assistantContent += content;
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (last?.role === "assistant") {
                return prev.map((m, i) =>
                  i === prev.length - 1 ? { ...m, content: assistantContent } : m
                );
              }
              return [...prev, { role: "assistant", content: assistantContent }];
            });
          }
        } catch {
          buffer = line + "\n" + buffer;
          break;
        }
      }
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      await streamChat(updatedMessages);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to get response");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) {
      toast.error("Please add your name and phone number.");
      return;
    }

    setIsSubmittingLead(true);
    try {
      const conversationSummary = messages
        .slice(-6)
        .map((message) => `${message.role}: ${message.content}`)
        .join("\n")
        .slice(0, 2000);

      const { error } = await supabase.from("ai_consultant_leads").insert({
        name: leadForm.name.trim(),
        phone: leadForm.phone.trim(),
        email: leadForm.email.trim() || null,
        cargo_type: leadForm.cargo_type || null,
        route: leadForm.route.trim() || null,
        urgency: leadForm.urgency,
        conversation_summary: conversationSummary || null,
      });

      if (error) throw error;

      toast.success("Request received! AirBridge will contact you with clearing support.");
      setShowLeadForm(false);
      setLeadForm({ name: "", phone: "", email: "", cargo_type: "", route: "China to Uganda", urgency: "soon" });
    } catch {
      toast.error("Could not submit request. Please try again or contact AirBridge directly.");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ura-gold/10 mb-4">
              <Bot className="w-8 h-8 text-ura-gold" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              AirBridge AI Customs Consultant
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
              Ask me anything about Uganda customs procedures, duty calculations,
              required documents, and clearing timelines.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg mx-auto">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-left text-sm p-3 rounded-lg border border-border hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
            <Button onClick={() => setShowLeadForm(true)} className="mt-5 bg-ura-gold hover:bg-ura-gold/90 text-primary-foreground">
              <Handshake className="w-4 h-4 mr-2" /> Hire AirBridge for Clearing
            </Button>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-ura-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-ura-gold" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm">{msg.content}</p>
              )}
            </div>
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-4 h-4 text-primary" />
              </div>
            )}
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-ura-gold/10 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-ura-gold" />
            </div>
            <div className="bg-muted rounded-xl px-4 py-3">
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-border p-4">
        {messages.length > 0 && (
          <div className="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg border border-ura-gold/30 bg-ura-gold/10 p-3">
            <p className="text-sm text-foreground">Need this handled for you?</p>
            <Button size="sm" onClick={() => setShowLeadForm(true)} className="bg-ura-gold hover:bg-ura-gold/90 text-primary-foreground">
              <Handshake className="w-4 h-4 mr-2" /> Request Clearing Support
            </Button>
          </div>
        )}
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about customs procedures, duty rates, documents..."
            rows={1}
            className="resize-none min-h-[44px]"
            disabled={isLoading}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="bg-ura-gold hover:bg-ura-gold/90 text-white flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          AI estimates only — verify rates with URA for exact figures.
        </p>
      </div>

      <Dialog open={showLeadForm} onOpenChange={setShowLeadForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Hire AirBridge Clearing Support</DialogTitle>
            <DialogDescription>Share your details and our team will follow up with the next clearing steps.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLeadSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="ai-lead-name">Name *</Label>
                <Input id="ai-lead-name" value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} maxLength={120} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ai-lead-phone">Phone *</Label>
                <Input id="ai-lead-phone" value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} maxLength={30} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ai-lead-email">Email</Label>
              <Input id="ai-lead-email" type="email" value={leadForm.email} onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })} maxLength={255} />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Cargo type</Label>
                <Select value={leadForm.cargo_type} onValueChange={(value) => setLeadForm({ ...leadForm, cargo_type: value })}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {cargoTypes.map((type) => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Urgency</Label>
                <Select value={leadForm.urgency} onValueChange={(value) => setLeadForm({ ...leadForm, urgency: value })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="this_week">This week</SelectItem>
                    <SelectItem value="soon">Soon</SelectItem>
                    <SelectItem value="planning">Planning stage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ai-lead-route">Route</Label>
              <Input id="ai-lead-route" value={leadForm.route} onChange={(e) => setLeadForm({ ...leadForm, route: e.target.value })} maxLength={160} />
            </div>
            <Button type="submit" className="w-full" disabled={isSubmittingLead}>{isSubmittingLead ? "Submitting..." : "Request Support"}</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UraConsultantChat;

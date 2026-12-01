import React from "react";
import { ChatImageSlider } from "@/components/ui/ChatWidget/ChatImageSlider";
import { useTranslations } from "next-intl";
//Icons
import { Send, Zap, ShieldCheck, Headset, Compass } from "lucide-react";

export function ChatHome({ onNewChat }: { onNewChat: () => void }) {
  const t = useTranslations("ChatWidget.Home");
  return (
    <div className="animate-fade-in-up flex flex-col justify-between min-h-[360PX] ">
      <div className="bg-linear-to-br from-gold-dark/40 via-surface to-lanka-black border border-gold/20 rounded-2xl p-5 relative overflow-hidden shadow-lg flex flex-col justify-between h-full">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div>
          <ChatImageSlider />
          <h2 className="text-2xl font-bold text-white mb-2 premium-serif">{t("greeting")}</h2>
          <p className="text-[13px] text-slate-300 mb-4 leading-relaxed">
            {t("description")}
          </p>

          {/* Trust Highlights (Non-clickable informational indicators) */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-3 pt-3 border-t border-white/10 select-none pointer-events-none">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <Zap size={12} className="shrink-0 text-gold/80" />
              <span className="truncate">{t("badges.quickReplies")}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <ShieldCheck size={12} className="shrink-0 text-gold/80" />
              <span className="truncate">{t("badges.safeSecure")}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <Headset size={12} className="shrink-0 text-gold/80" />
              <span className="truncate">{t("badges.service")}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <Compass size={12} className="shrink-0 text-gold/80" />
              <span className="truncate">{t("badges.tailoredTours")}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onNewChat}
          className="relative w-full bg-white rounded-[14px] px-3.5 pt-3.5 pb-6 flex items-center justify-between hover:bg-slate-100 hover:scale-[1.02] transition-all duration-300 shadow-xl group mt-2 cursor-pointer"
        >
          <div className="text-left min-w-0">
            <p className="font-bold text-lanka-black text-[13px]">{t("newConversation")}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{t("replyTime")}</p>
          </div>
          <span className="absolute bottom-2 right-3.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
            <span className="group-hover:underline underline-offset-2">{t("clickHere")}</span>
            <Send
              size={12}
              className="mb-0.5 text-gold-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </button>
      </div>
    </div>
  );
}

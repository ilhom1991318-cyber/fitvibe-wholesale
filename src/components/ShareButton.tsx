"use client";

import React, { useState } from "react";
import { Share2, Facebook, Send, Instagram, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import Link from "next/link";

interface ShareButtonProps {
  url?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  className?: string;
  iconOnly?: boolean;
  isMobile?: boolean;
  iconColor?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({
  url,
  title = "",
  description = "",
  imageUrl = "",
  className = "",
  iconOnly = false,
  isMobile = false,
  iconColor = "text-gray-600",
}) => {
  const t = useTranslations("");
  const [copied, setCopied] = useState(false);

  // Get current URL if not provided
  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");

  // Encode parameters for URLs
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const encodedImage = encodeURIComponent(imageUrl);

  const shareToFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
    window.open(facebookUrl, "_blank", "width=600,height=400");
  };

  const shareToTelegram = () => {
    const text = title ? `${title}\n${shareUrl}` : shareUrl;
    const telegramUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(text)}`;
    window.open(telegramUrl, "_blank", "width=600,height=400");
  };

  const shareToInstagram = () => {
    // Instagram doesn't have direct URL sharing, so we'll copy to clipboard with a message
    const instagramText = `${title}\n${shareUrl}\n\nInstagram orqali ulashish uchun bu matnni nusxalab oling!`;
    navigator.clipboard.writeText(instagramText).then(() => {
      toast.info(t("Text copied for Instagram! Create a post on Instagram and paste it"));
    }).catch(() => {
      toast.error(t("Failed to copy text"));
    });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success(t("URL copied successfully!"));

      // Reset copied state after 2 seconds
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      toast.error(t("Failed to copy URL"));
    }
  };

  const handleNativeShare = async () => {
    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled or error occurred
        console.log('Native share cancelled or failed:', err);
      }
    } else {
      // Fallback to dropdown menu on non-mobile devices
      return false;
    }
    return true;
  };

  // Check if native share is available
  const isNativeShareAvailable = typeof navigator !== 'undefined' && navigator.share;

  // If mobile, native share is available and iconOnly mode, use native share
  if (isMobile && iconOnly && isNativeShareAvailable) {
    return (
      <button
        className={`p-2 rounded-full hover:bg-gray-50 transition-colors cursor-pointer focus:outline-none ${className}`}
        onClick={handleNativeShare}
      >
        <Share2 size={18} className={iconColor} />
      </button>
    );
  }

  // Otherwise, use dropdown menu
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {iconOnly ? (
          <button
            className={`${isMobile ? 'bg-transparent' : 'bg-white'} p-2 rounded-full hover:bg-gray-50 transition-colors cursor-pointer focus:outline-none ${className}`}
          >
            <Share2 size={18} className={iconColor} />
          </button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className={`flex items-center gap-2 ${className}`}
          >
            <Share2 size={16} />
            {t("Share")}
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-0">
        {/* Header section */}
        <div className="bg-[#456558] text-white p-3 rounded-t-[6px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Делитесь и зарабатывайте</span>
            <Link 
              href="/pages/referral-rules-pages" 
              className="text-xs underline hover:no-underline transition-all"
            >
              Узнать подробнее
            </Link>
          </div>
        </div>

        <div className="p-1">
          <DropdownMenuItem
            onClick={shareToFacebook}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Facebook size={16} className="text-blue-600" />
            Facebook
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={shareToTelegram}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Send size={16} className="text-blue-500" />
            Telegram
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={shareToInstagram}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Instagram size={16} className="text-pink-600" />
            Instagram
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={copyToClipboard}
            className="flex items-center gap-2 cursor-pointer"
          >
            {copied ? (
              <Check size={16} className="text-green-600" />
            ) : (
              <Copy size={16} className="text-gray-600" />
            )}
            {copied ? t("Copied!") : t("Copy URL")}
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ShareButton;

import React from 'react';
import {
  BadgeCheck, BookOpen, Bot, CalendarCheck, Clapperboard, Compass, FileSearch, Gauge, GraduationCap, Images, LayoutTemplate, Link2,
  type LucideIcon, Map, MapPin, MessageCircle, MessagesSquare, Newspaper, PenLine, Quote, Radar, Radio, Rocket, Search, Send, Share2,
  Sparkles, Star, Store, Target, Workflow, Wrench,
} from 'lucide-react';

/** Icon and one short line for each sub-service, used in menus and cards. */
const SUB: Record<string, [LucideIcon, string]> = {
  'ai-visibility-audit-tracking': [Radar, 'See who AI names, and why'],
  'generative-engine-optimization': [Sparkles, 'Be described and recommended correctly'],
  'answer-engine-optimization': [MessageCircle, 'Be the direct answer'],
  'ai-citations-entity-building': [Quote, 'Get cited by sources AI trusts'],
  'technical-seo': [Gauge, 'Speed, crawling and indexing'],
  'on-page-seo-architecture': [LayoutTemplate, 'The right page for each search'],
  'authority-digital-pr': [Newspaper, 'Earn mentions that count'],
  'local-ecommerce-seo': [MapPin, 'Stores, locations and products'],
  'profile-setup-optimization': [Store, 'Complete, correct and verified'],
  'reviews-reputation': [Star, 'Ask everyone, answer everyone'],
  'posts-photos-updates': [Images, 'Always looks open and current'],
  'maps-visibility-reporting': [Map, 'See where you show up'],
  'content-strategy': [Compass, 'Topics buyers care about'],
  'thought-leadership-founder-content': [PenLine, 'Your ideas, in your voice'],
  'conversion-copywriting': [Target, 'Pages that get the call'],
  'content-distribution': [Share2, 'One piece, many channels'],
  'ai-chat-voice-agents': [MessagesSquare, 'Answer chats and calls'],
  'lead-qualification-follow-up': [CalendarCheck, 'Reply, qualify and book'],
  'crm-workflow-automation': [Workflow, 'No more copy and paste'],
  'internal-ops-copilots': [Bot, 'Answers from your own documents'],
  'chatgpt-ads': [Search, 'Reach people as they ask'],
  'reddit-ads': [Radio, 'Reach people as they compare'],
  'positioning-messaging': [BadgeCheck, 'Say it so buyers get it'],
  'product-launches': [Rocket, 'Launches people notice'],
  'activation-onboarding': [GraduationCap, 'Help new users succeed'],
  'sales-enablement': [BookOpen, 'Material that closes deals'],
  'gtm-strategy': [Compass, 'Who to sell to, and how'],
  'signal-based-outbound': [Send, 'Write when there is a reason'],
  'content-production-agents': [Clapperboard, 'Researched drafts, every week'],
  'distribution-agents': [Link2, 'Every post in the right place'],
};

export const subNote = (slug: string) => SUB[slug]?.[1] ?? '';

export const SubServiceIcon: React.FC<{ slug: string; size?: number; className?: string }> = ({ slug, size = 20, className = '' }) => {
  const Icon = SUB[slug]?.[0] ?? (slug.includes('audit') ? FileSearch : Wrench);
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center text-white ${className}`}
      style={{
        width: size * 2.2,
        height: size * 2.2,
        borderRadius: size * 0.66,
        background: 'linear-gradient(160deg,#8b7bff,#4a2ff0 55%,#0c38ff)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.45), 0 10px 22px -10px rgba(76,48,240,.9)',
      }}
    >
      <Icon size={size} strokeWidth={1.9} />
    </span>
  );
};

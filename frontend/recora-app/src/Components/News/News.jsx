import React, { useEffect, useRef, useState } from "react";

/* ================= API KEYS ================= */
const GNEWS_KEY = "4503a5e128d9d66096c9d654627d0ad0";
const CURRENTS_KEY = "Al8Vv3V8-81i7h6-V394r92kq_AMqR3vRwgO0M4MPOA7bIeJ";
// const GNEWS_KEY = "";
// const CURRENTS_KEY = "";

/* ================= INDIAN LANGUAGES WITH TRANSLATIONS ================= */
const indianLanguages = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "\u0939\u093F\u0902\u0926\u0940" },
  { code: "ta", label: "Tamil", native: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD" },
  {
    code: "te",
    label: "Telugu",
    native: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41",
  },
  { code: "bn", label: "Bengali", native: "\u09AC\u09BE\u0982\u09B2\u09BE" },
  { code: "mr", label: "Marathi", native: "\u092E\u0930\u093E\u0920\u0940" },
  {
    code: "gu",
    label: "Gujarati",
    native: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0",
  },
  { code: "kn", label: "Kannada", native: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1" },
  {
    code: "ml",
    label: "Malayalam",
    native: "\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02",
  },
  {
    code: "pa",
    label: "Punjabi",
    native: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40",
  },
  { code: "ur", label: "Urdu", native: "\u0627\u0631\u062F\u0648" },
  { code: "kok", label: "Konkani", native: "कोंकणी" },
];

/* ================= UI TRANSLATIONS ================= */
const translations = {
  en: {
    title: "The Daily Recora",
    tagline: "Your trusted source for news",
    searchPlaceholder: "Search news...",
    featured: "Featured",
    moreStories: "More Stories",
    readFullStory: "Read Full Story",
    continueReading: "Continue reading",
    read: "Read",
    more: "More",
    filter: "Filter",
    hidden: "Hidden",
    safeMode: "Safe Mode",
    hiddenOnly: "Hidden Only",
    all: "All",
    blur: "Blur",
    on: "ON",
    off: "OFF",
    contentFilters: "Content Filters",
    hideAdult: "Hide 18+ Content",
    hideViolence: "Hide Violence",
    apiLimitReached: "API Limit Reached",
    tryAgainLater: "Please try again later",
    retry: "Retry",
    noArticles: "No Articles Found",
    tryDifferent: "Try a different category",
    price: "Price: Free",
    headlines: "Headlines",
    world: "World",
    business: "Business",
    technology: "Technology",
    entertainment: "Entertainment",
    science: "Science",
    health: "Health",
    ai: "AI",
    bollywood: "Bollywood",
    hollywood: "Hollywood",
    movies: "Movies",
    nation: "Nation",
    space: "Space",
    education: "Education",
    environment: "Environment",
  },
  hi: {
    title:
      "\u0926\u0948\u0928\u093F\u0915 \u0930\u093F\u0915\u094B\u0930\u093E",
    tagline:
      "\u0938\u092E\u093E\u091A\u093E\u0930 \u0915\u093E \u0906\u092A\u0915\u093E \u0935\u093F\u0936\u094D\u0935\u0938\u0928\u0940\u092F \u0938\u094D\u0930\u094B\u0924",
    searchPlaceholder:
      "\u0938\u092E\u093E\u091A\u093E\u0930 \u0916\u094B\u091C\u0947\u0902...",
    featured: "\u092E\u0941\u0916\u094D\u092F",
    moreStories: "\u0914\u0930 \u0916\u092C\u0930\u0947\u0902",
    readFullStory:
      "\u092A\u0942\u0930\u0940 \u0916\u092C\u0930 \u092A\u0922\u093C\u0947\u0902",
    continueReading: "\u0906\u0917\u0947 \u092A\u0922\u093C\u0947\u0902",
    read: "\u092A\u0922\u093C\u0947\u0902",
    more: "\u0914\u0930",
    filter: "\u092B\u093C\u093F\u0932\u094D\u091F\u0930",
    hidden: "\u091B\u093F\u092A\u093E \u0939\u0941\u0906",
    safeMode:
      "\u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u092E\u094B\u0921",
    hiddenOnly: "\u0915\u0947\u0935\u0932 \u091B\u093F\u092A\u093E",
    all: "\u0938\u092D\u0940",
    blur: "\u0927\u0941\u0902\u0927\u0932\u093E",
    on: "\u091A\u093E\u0932\u0942",
    off: "\u092C\u0902\u0926",
    contentFilters:
      "\u0938\u093E\u092E\u0917\u094D\u0930\u0940 \u092B\u093C\u093F\u0932\u094D\u091F\u0930",
    hideAdult:
      "18+ \u0938\u093E\u092E\u0917\u094D\u0930\u0940 \u091B\u093F\u092A\u093E\u090F\u0902",
    hideViolence:
      "\u0939\u093F\u0902\u0938\u093E \u091B\u093F\u092A\u093E\u090F\u0902",
    apiLimitReached: "API \u0938\u0940\u092E\u093E \u092A\u0942\u0930\u0940",
    tryAgainLater:
      "\u0915\u0943\u092A\u092F\u093E \u092C\u093E\u0926 \u092E\u0947\u0902 \u092A\u094D\u0930\u092F\u093E\u0938 \u0915\u0930\u0947\u0902",
    retry: "\u092A\u0941\u0928\u0903 \u092A\u094D\u0930\u092F\u093E\u0938",
    noArticles:
      "\u0915\u094B\u0908 \u0932\u0947\u0916 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E",
    tryDifferent:
      "\u0915\u094B\u0908 \u0905\u0928\u094D\u092F \u0936\u094D\u0930\u0947\u0923\u0940 \u0906\u091C\u093C\u092E\u093E\u090F\u0902",
    price:
      "\u092E\u0942\u0932\u094D\u092F: \u092E\u0941\u092B\u093C\u094D\u0924",
    headlines: "\u0938\u0941\u0930\u094D\u0916\u093F\u092F\u093E\u0901",
    world: "\u0935\u093F\u0936\u094D\u0935",
    business: "\u0935\u094D\u092F\u093E\u092A\u093E\u0930",
    technology: "\u0924\u0915\u0928\u0940\u0915",
    entertainment: "\u092E\u0928\u094B\u0930\u0902\u091C\u0928",
    science: "\u0935\u093F\u091C\u094D\u091E\u093E\u0928",
    health: "\u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F",
    ai: "\u090F\u0906\u0908",
    bollywood: "\u092C\u0949\u0932\u0940\u0935\u0941\u0921",
    hollywood: "\u0939\u0949\u0932\u0940\u0935\u0941\u0921",
    movies: "\u092B\u093F\u0932\u094D\u092E\u0947\u0902",
    nation: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930",
    space: "\u0905\u0902\u0924\u0930\u093F\u0915\u094D\u0937",
    education: "\u0936\u093F\u0915\u094D\u0937\u093E",
    environment: "\u092A\u0930\u094D\u092F\u093E\u0935\u0930\u0923",
  },
  ta: {
    title:
      "\u0BA4\u0BBF\u0BA9\u0B9A\u0BB0\u0BBF \u0BB0\u0BBF\u0B95\u0BCB\u0BB0\u0BBE",
    tagline:
      "\u0BA8\u0BAE\u0BCD\u0BAA\u0B95\u0BAE\u0BBE\u0BA9 \u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBF \u0BAE\u0BC2\u0BB2\u0BAE\u0BCD",
    searchPlaceholder:
      "\u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBF \u0BA4\u0BC7\u0B9F\u0BC1...",
    featured: "\u0B9A\u0BBF\u0BB1\u0BAA\u0BCD\u0BAA\u0BC1",
    moreStories:
      "\u0BAE\u0BC7\u0BB2\u0BC1\u0BAE\u0BCD \u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBF\u0B95\u0BB3\u0BCD",
    readFullStory:
      "\u0BAE\u0BC1\u0BB4\u0BC1 \u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBF \u0BAA\u0B9F\u0BBF\u0B95\u0BCD\u0B95",
    continueReading:
      "\u0BA4\u0BCA\u0B9F\u0BB0\u0BCD\u0BA8\u0BCD\u0BA4\u0BC1 \u0BAA\u0B9F\u0BBF\u0B95\u0BCD\u0B95",
    read: "\u0BAA\u0B9F\u0BBF\u0B95\u0BCD\u0B95",
    more: "\u0BAE\u0BC7\u0BB2\u0BC1\u0BAE\u0BCD",
    filter: "\u0BB5\u0B9F\u0BBF\u0B95\u0B9F\u0BCD\u0B9F\u0BBF",
    hidden:
      "\u0BAE\u0BB1\u0BC8\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1",
    safeMode: "\u0BAA\u0BBE\u0BA4\u0BC1\u0B95\u0BBE\u0BAA\u0BCD\u0BAA\u0BC1",
    hiddenOnly:
      "\u0BAE\u0BB1\u0BC8\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 \u0BAE\u0B9F\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD",
    all: "\u0B85\u0BA9\u0BC8\u0BA4\u0BCD\u0BA4\u0BC1\u0BAE\u0BCD",
    blur: "\u0BAE\u0B99\u0BCD\u0B95\u0BB2\u0BCD",
    on: "\u0B86\u0BA9\u0BCD",
    off: "\u0B86\u0BAA\u0BCD",
    contentFilters:
      "\u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95 \u0BB5\u0B9F\u0BBF\u0B95\u0B9F\u0BCD\u0B9F\u0BBF",
    hideAdult: "18+ \u0BAE\u0BB1\u0BC8\u0B95\u0BCD\u0B95",
    hideViolence:
      "\u0BB5\u0BA9\u0BCD\u0BAE\u0BC1\u0BB1\u0BC8 \u0BAE\u0BB1\u0BC8\u0B95\u0BCD\u0B95",
    apiLimitReached:
      "API \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1 \u0BAE\u0BC1\u0B9F\u0BBF\u0BA8\u0BCD\u0BA4\u0BA4\u0BC1",
    tryAgainLater:
      "\u0BAA\u0BBF\u0BA9\u0BCD\u0BA9\u0BB0\u0BCD \u0BAE\u0BC1\u0BAF\u0BB1\u0BCD\u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BB5\u0BC1\u0BAE\u0BCD",
    retry: "\u0BAE\u0BC0\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD",
    noArticles:
      "\u0B95\u0B9F\u0BCD\u0B9F\u0BC1\u0BB0\u0BC8\u0B95\u0BB3\u0BCD \u0B87\u0BB2\u0BCD\u0BB2\u0BC8",
    tryDifferent:
      "\u0BB5\u0BC7\u0BB1\u0BC1 \u0BB5\u0B95\u0BC8 \u0BAE\u0BC1\u0BAF\u0BB1\u0BCD\u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BB5\u0BC1\u0BAE\u0BCD",
    price: "\u0BB5\u0BBF\u0BB2\u0BC8: \u0B89\u0BB2\u0B95\u0BAE\u0BCD",
    headlines:
      "\u0BA4\u0BB2\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1\u0B9A\u0BCD\u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBF",
    world: "\u0B89\u0BB2\u0B95\u0BAE\u0BCD",
    business: "\u0BB5\u0BA3\u0BBF\u0B95\u0BAE\u0BCD",
    technology:
      "\u0BA4\u0BCA\u0BB4\u0BBF\u0BB2\u0BCD\u0BA8\u0BC1\u0B9F\u0BCD\u0BAA\u0BAE\u0BCD",
    entertainment:
      "\u0BAA\u0BCA\u0BB4\u0BC1\u0BA4\u0BC1\u0BAA\u0BCB\u0B95\u0BCD\u0B95\u0BC1",
    science: "\u0BB5\u0BBF\u0B9E\u0BCD\u0B9E\u0BBE\u0BA9\u0BAE\u0BCD",
    health: "\u0B86\u0BB0\u0BCB\u0B95\u0BCD\u0B95\u0BBF\u0BAF\u0BAE\u0BCD",
    ai: "\u0B9A\u0BC6\u0BAF\u0BB1\u0BCD\u0B95\u0BC8 \u0BA8\u0BC1\u0BA3\u0BCD\u0BA3\u0BB1\u0BBF\u0BB5\u0BC1",
    bollywood: "\u0BAA\u0BBE\u0BB2\u0BBF\u0BB5\u0BC1\u0B9F\u0BCD",
    hollywood: "\u0BB9\u0BBE\u0BB2\u0BBF\u0BB5\u0BC1\u0B9F\u0BCD",
    movies:
      "\u0BA4\u0BBF\u0BB0\u0BC8\u0BAA\u0BCD\u0BAA\u0B9F\u0B99\u0BCD\u0B95\u0BB3\u0BCD",
    nation: "\u0BA8\u0BBE\u0B9F\u0BC1",
    space: "\u0BB5\u0BBF\u0BA3\u0BCD\u0BB5\u0BC6\u0BB3\u0BBF",
    education: "\u0B95\u0BB2\u0BCD\u0BB5\u0BBF",
    environment: "\u0B9A\u0BC2\u0BB4\u0BB2\u0BCD",
  },
  te: {
    title:
      "\u0C26\u0C48\u0C28\u0C3F\u0C15 \u0C30\u0C3F\u0C15\u0C4B\u0C30\u0C3E",
    tagline:
      "\u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C32 \u0C28\u0C2E\u0C4D\u0C2E\u0C15\u0C2E\u0C48\u0C28 \u0C2E\u0C42\u0C32\u0C02",
    searchPlaceholder:
      "\u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C32\u0C41 \u0C35\u0C46\u0C24\u0C15\u0C02\u0C21\u0C3F...",
    featured: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C2F\u0C47\u0C15",
    moreStories:
      "\u0C2E\u0C30\u0C3F\u0C28\u0C4D\u0C28\u0C3F \u0C15\u0C25\u0C28\u0C3E\u0C32\u0C41",
    readFullStory:
      "\u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u0C15\u0C25 \u0C1A\u0C26\u0C35\u0C02\u0C21\u0C3F",
    continueReading:
      "\u0C1A\u0C26\u0C35\u0C21\u0C02 \u0C15\u0C4A\u0C28\u0C38\u0C3E\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    read: "\u0C1A\u0C26\u0C35\u0C02\u0C21\u0C3F",
    more: "\u0C2E\u0C30\u0C3F\u0C28\u0C4D\u0C28\u0C3F",
    filter: "\u0C2B\u0C3F\u0C32\u0C4D\u0C1F\u0C30\u0C4D",
    hidden: "\u0C26\u0C3E\u0C1A\u0C3F\u0C28",
    safeMode: "\u0C38\u0C41\u0C30\u0C15\u0C4D\u0C37\u0C3F\u0C24",
    hiddenOnly:
      "\u0C26\u0C3E\u0C1A\u0C3F\u0C28\u0C35\u0C3F \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47",
    all: "\u0C05\u0C28\u0C4D\u0C28\u0C40",
    blur: "\u0C2E\u0C38\u0C15",
    on: "\u0C06\u0C28\u0C4D",
    off: "\u0C06\u0C2B\u0C4D",
    contentFilters:
      "\u0C15\u0C02\u0C1F\u0C46\u0C02\u0C1F\u0C4D \u0C2B\u0C3F\u0C32\u0C4D\u0C1F\u0C30\u0C4D\u0C32\u0C41",
    hideAdult: "18+ \u0C26\u0C3E\u0C1A\u0C02\u0C21\u0C3F",
    hideViolence:
      "\u0C39\u0C3F\u0C02\u0C38 \u0C26\u0C3E\u0C1A\u0C02\u0C21\u0C3F",
    apiLimitReached:
      "API \u0C2A\u0C30\u0C3F\u0C2E\u0C3F\u0C24\u0C3F \u0C1A\u0C47\u0C30\u0C3F\u0C02\u0C26\u0C3F",
    tryAgainLater:
      "\u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C2A\u0C4D\u0C30\u0C2F\u0C24\u0C4D\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    retry:
      "\u0C2E\u0C33\u0C4D\u0C33\u0C40 \u0C2A\u0C4D\u0C30\u0C2F\u0C24\u0C4D\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    noArticles:
      "\u0C35\u0C4D\u0C2F\u0C3E\u0C38\u0C3E\u0C32\u0C41 \u0C15\u0C28\u0C41\u0C17\u0C4A\u0C28\u0C32\u0C47\u0C26\u0C41",
    tryDifferent:
      "\u0C35\u0C47\u0C30\u0C47 \u0C35\u0C3F\u0C2D\u0C3E\u0C17\u0C02 \u0C2A\u0C4D\u0C30\u0C2F\u0C24\u0C4D\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    price: "\u0C27\u0C30: \u0C09\u0C1A\u0C3F\u0C24\u0C02",
    headlines: "\u0C39\u0C46\u0C21\u0C4D\u0C32\u0C48\u0C28\u0C4D\u0C38\u0C4D",
    world: "\u0C2A\u0C4D\u0C30\u0C2A\u0C02\u0C1A\u0C02",
    business: "\u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3E\u0C30\u0C02",
    technology: "\u0C38\u0C3E\u0C02\u0C15\u0C47\u0C24\u0C3F\u0C15\u0C24",
    entertainment: "\u0C35\u0C3F\u0C28\u0C4B\u0C26\u0C02",
    science: "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D",
    health: "\u0C06\u0C30\u0C4B\u0C17\u0C4D\u0C2F\u0C02",
    ai: "\u0C0E\u0C10",
    bollywood: "\u0C2C\u0C3E\u0C32\u0C40\u0C35\u0C41\u0C21\u0C4D",
    hollywood: "\u0C39\u0C3E\u0C32\u0C40\u0C35\u0C41\u0C21\u0C4D",
    movies: "\u0C38\u0C3F\u0C28\u0C3F\u0C2E\u0C3E\u0C32\u0C41",
    nation: "\u0C26\u0C47\u0C36\u0C02",
    space: "\u0C05\u0C02\u0C24\u0C30\u0C3F\u0C15\u0C4D\u0C37\u0C02",
    education: "\u0C35\u0C3F\u0C26\u0C4D\u0C2F",
    environment: "\u0C2A\u0C30\u0C4D\u0C2F\u0C3E\u0C35\u0C30\u0C23\u0C02",
  },
  bn: {
    title:
      "\u09A6\u09C8\u09A8\u09BF\u0995 \u09B0\u09BF\u0995\u09CB\u09B0\u09BE",
    tagline:
      "\u09B8\u0982\u09AC\u09BE\u09A6\u09C7\u09B0 \u09AC\u09BF\u09B6\u09CD\u09AC\u09B8\u09CD\u09A4 \u0989\u09CE\u09B8",
    searchPlaceholder:
      "\u09B8\u0982\u09AC\u09BE\u09A6 \u0996\u09C1\u0981\u099C\u09C1\u09A8...",
    featured: "\u09AC\u09BF\u09B6\u09C7\u09B7",
    moreStories: "\u0986\u09B0\u0993 \u0996\u09AC\u09B0",
    readFullStory:
      "\u09AA\u09C1\u09B0\u09CB \u0996\u09AC\u09B0 \u09AA\u09A1\u09BC\u09C1\u09A8",
    continueReading:
      "\u09AA\u09A1\u09BC\u09A4\u09C7 \u09A5\u09BE\u0995\u09C1\u09A8",
    read: "\u09AA\u09A1\u09BC\u09C1\u09A8",
    more: "\u0986\u09B0\u0993",
    filter: "\u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0",
    hidden: "\u09B2\u09C1\u0995\u09BE\u09A8\u09CB",
    safeMode: "\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6",
    hiddenOnly: "\u09B6\u09C1\u09A7\u09C1 \u09B2\u09C1\u0995\u09BE\u09A8\u09CB",
    all: "\u09B8\u09AC",
    blur: "\u09A7\u09C1\u09B8\u09B0",
    on: "\u099A\u09BE\u09B2\u09C1",
    off: "\u09AC\u09A8\u09CD\u09A7",
    contentFilters:
      "\u09AC\u09BF\u09B7\u09AF\u09BC\u09AC\u09B8\u09CD\u09A4\u09C1 \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0",
    hideAdult: "18+ \u09B2\u09C1\u0995\u09BE\u09A8",
    hideViolence:
      "\u09B8\u09B9\u09BF\u0982\u09B8\u09A4\u09BE \u09B2\u09C1\u0995\u09BE\u09A8",
    apiLimitReached:
      "API \u09B8\u09C0\u09AE\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7",
    tryAgainLater:
      "\u09AA\u09B0\u09C7 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8",
    retry: "\u09AA\u09C1\u09A8\u09B0\u09BE\u09AF\u09BC",
    noArticles:
      "\u0995\u09CB\u09A8\u09CB \u09A8\u09BF\u09AC\u09A8\u09CD\u09A7 \u09A8\u09C7\u0987",
    tryDifferent:
      "\u0985\u09A8\u09CD\u09AF \u09AC\u09BF\u09AD\u09BE\u0997 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8",
    price:
      "\u09AE\u09C2\u09B2\u09CD\u09AF: \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7",
    headlines: "\u09B6\u09BF\u09B0\u09CB\u09A8\u09BE\u09AE",
    world: "\u09AC\u09BF\u09B6\u09CD\u09AC",
    business: "\u09AC\u09CD\u09AF\u09AC\u09B8\u09BE",
    technology: "\u09AA\u09CD\u09B0\u09AF\u09C1\u0995\u09CD\u09A4\u09BF",
    entertainment: "\u09AC\u09BF\u09A8\u09CB\u09A6\u09A8",
    science: "\u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8",
    health: "\u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF",
    ai: "\u098F\u0986\u0987",
    bollywood: "\u09AC\u09B2\u09BF\u0989\u09A1",
    hollywood: "\u09B9\u09B2\u09BF\u0989\u09A1",
    movies: "\u099A\u09B2\u099A\u09CD\u099A\u09BF\u09A4\u09CD\u09B0",
    nation: "\u09A6\u09C7\u09B6",
    space: "\u09AE\u09B9\u09BE\u0995\u09BE\u09B6",
    education: "\u09B6\u09BF\u0995\u09CD\u09B7\u09BE",
    environment: "\u09AA\u09B0\u09BF\u09AC\u09C7\u09B6",
  },
  mr: {
    title:
      "\u0926\u0948\u0928\u093F\u0915 \u0930\u093F\u0915\u094B\u0930\u093E",
    tagline:
      "\u092C\u093E\u0924\u092E\u094D\u092F\u093E\u0902\u091A\u093E \u0935\u093F\u0936\u094D\u0935\u093E\u0938\u0942 \u0938\u094D\u0930\u094B\u0924",
    searchPlaceholder:
      "\u092C\u093E\u0924\u092E\u094D\u092F\u093E \u0936\u094B\u0927\u093E...",
    featured:
      "\u0935\u0948\u0936\u093F\u0937\u094D\u091F\u094D\u092F\u0915\u0943\u0924",
    moreStories:
      "\u0905\u0927\u093F\u0915 \u092C\u093E\u0924\u092E\u094D\u092F\u093E",
    readFullStory:
      "\u0938\u0902\u092A\u0942\u0930\u094D\u0923 \u092C\u093E\u0924\u092E\u0940 \u0935\u093E\u091A\u093E",
    continueReading:
      "\u0935\u093E\u091A\u0928\u0947 \u0938\u0941\u0930\u0942 \u0920\u0947\u0935\u093E",
    read: "\u0935\u093E\u091A\u093E",
    more: "\u0905\u0927\u093F\u0915",
    filter: "\u092B\u093F\u0932\u094D\u091F\u0930",
    hidden: "\u0932\u092A\u0935\u0932\u0947\u0932\u0947",
    safeMode: "\u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924",
    hiddenOnly:
      "\u092B\u0915\u094D\u0924 \u0932\u092A\u0935\u0932\u0947\u0932\u0947",
    all: "\u0938\u0930\u094D\u0935",
    blur: "\u0905\u0938\u094D\u092A\u0937\u094D\u091F",
    on: "\u091A\u093E\u0932\u0942",
    off: "\u092C\u0902\u0926",
    contentFilters:
      "\u0938\u093E\u092E\u0917\u094D\u0930\u0940 \u092B\u093F\u0932\u094D\u091F\u0930",
    hideAdult: "18+ \u0932\u092A\u0935\u093E",
    hideViolence: "\u0939\u093F\u0902\u0938\u093E \u0932\u092A\u0935\u093E",
    apiLimitReached:
      "API \u092E\u0930\u094D\u092F\u093E\u0926\u093E \u0938\u0902\u092A\u0932\u0940",
    tryAgainLater:
      "\u0928\u0902\u0924\u0930 \u092A\u094D\u0930\u092F\u0924\u094D\u0928 \u0915\u0930\u093E",
    retry:
      "\u092A\u0941\u0928\u094D\u0939\u093E \u092A\u094D\u0930\u092F\u0924\u094D\u0928",
    noArticles:
      "\u0932\u0947\u0916 \u0938\u093E\u092A\u0921\u0932\u0947 \u0928\u093E\u0939\u0940\u0924",
    tryDifferent:
      "\u0935\u0947\u0917\u0933\u0940 \u0936\u094D\u0930\u0947\u0923\u0940 \u0935\u093E\u092A\u0930\u093E",
    price: "\u0915\u093F\u0902\u092E\u0924: \u092E\u094B\u092B\u0924",
    headlines:
      "\u092E\u0941\u0916\u094D\u092F \u092C\u093E\u0924\u092E\u094D\u092F\u093E",
    world: "\u091C\u0917",
    business: "\u0935\u094D\u092F\u0935\u0938\u093E\u092F",
    technology: "\u0924\u0902\u0924\u094D\u0930\u091C\u094D\u091E\u093E\u0928",
    entertainment: "\u092E\u0928\u094B\u0930\u0902\u091C\u0928",
    science: "\u0935\u093F\u091C\u094D\u091E\u093E\u0928",
    health: "\u0906\u0930\u094B\u0917\u094D\u092F",
    ai: "\u090F\u0906\u092F",
    bollywood: "\u092C\u0949\u0932\u093F\u0935\u0941\u0921",
    hollywood: "\u0939\u0949\u0932\u093F\u0935\u0941\u0921",
    movies: "\u091A\u093F\u0924\u094D\u0930\u092A\u091F",
    nation: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930",
    space: "\u0905\u0902\u0924\u0930\u093E\u0933",
    education: "\u0936\u093F\u0915\u094D\u0937\u0923",
    environment: "\u092A\u0930\u094D\u092F\u093E\u0935\u0930\u0923",
  },
  gu: {
    title:
      "\u0AA6\u0AC8\u0AA8\u0ABF\u0A95 \u0AB0\u0ABF\u0A95\u0ACB\u0AB0\u0ABE",
    tagline:
      "\u0AB8\u0AAE\u0ABE\u0A9A\u0ABE\u0AB0\u0AA8\u0ACB \u0AB5\u0ABF\u0AB6\u0ACD\u0AB5\u0AB8\u0AA8\u0AC0\u0AAF \u0AB8\u0ACD\u0AB0\u0ACB\u0AA4",
    searchPlaceholder:
      "\u0AB8\u0AAE\u0ABE\u0A9A\u0ABE\u0AB0 \u0AB6\u0ACB\u0AA7\u0ACB...",
    featured: "\u0AB5\u0ABF\u0AB6\u0AC7\u0AB7",
    moreStories:
      "\u0AB5\u0AA7\u0AC1 \u0AB5\u0ABE\u0AB0\u0ACD\u0AA4\u0ABE\u0A93",
    readFullStory:
      "\u0AAA\u0AC2\u0AB0\u0AC0 \u0AB5\u0ABE\u0AB0\u0ACD\u0AA4\u0ABE \u0AB5\u0ABE\u0A82\u0A9A\u0ACB",
    continueReading:
      "\u0AB5\u0ABE\u0A82\u0A9A\u0AA8 \u0A9A\u0ABE\u0AB2\u0AC1 \u0AB0\u0ABE\u0A96\u0ACB",
    read: "\u0AB5\u0ABE\u0A82\u0A9A\u0ACB",
    more: "\u0AB5\u0AA7\u0AC1",
    filter: "\u0AAB\u0ABF\u0AB2\u0ACD\u0A9F\u0AB0",
    hidden: "\u0A9B\u0AC1\u0AAA\u0ABE\u0AAF\u0AC7\u0AB2\u0AC1\u0A82",
    safeMode: "\u0AB8\u0AC1\u0AB0\u0A95\u0ACD\u0AB7\u0ABF\u0AA4",
    hiddenOnly:
      "\u0AAB\u0A95\u0ACD\u0AA4 \u0A9B\u0AC1\u0AAA\u0ABE\u0AAF\u0AC7\u0AB2\u0AC1\u0A82",
    all: "\u0AAC\u0AA7\u0ABE",
    blur: "\u0A85\u0AB8\u0ACD\u0AAA\u0AB7\u0ACD\u0A9F",
    on: "\u0A9A\u0ABE\u0AB2\u0AC1",
    off: "\u0AAC\u0A82\u0AA7",
    contentFilters:
      "\u0AB8\u0ABE\u0AAE\u0A97\u0ACD\u0AB0\u0AC0 \u0AAB\u0ABF\u0AB2\u0ACD\u0A9F\u0AB0",
    hideAdult: "18+ \u0A9B\u0AC1\u0AAA\u0ABE\u0AB5\u0ACB",
    hideViolence:
      "\u0AB9\u0ABF\u0A82\u0AB8\u0ABE \u0A9B\u0AC1\u0AAA\u0ABE\u0AB5\u0ACB",
    apiLimitReached:
      "API \u0AAE\u0AB0\u0ACD\u0AAF\u0ABE\u0AA6\u0ABE \u0AAA\u0AC2\u0AB0\u0ACD\u0AA3",
    tryAgainLater:
      "\u0AAA\u0A9B\u0AC0 \u0AAA\u0ACD\u0AB0\u0AAF\u0ABE\u0AB8 \u0A95\u0AB0\u0ACB",
    retry: "\u0AAB\u0AB0\u0AC0 \u0AAA\u0ACD\u0AB0\u0AAF\u0ABE\u0AB8",
    noArticles: "\u0A95\u0ACB\u0A88 \u0AB2\u0AC7\u0A96 \u0AA8\u0AA5\u0AC0",
    tryDifferent:
      "\u0A85\u0AB2\u0A97 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0 \u0A85\u0A9C\u0AAE\u0ABE\u0AB5\u0ACB",
    price: "\u0A95\u0ABF\u0A82\u0AAE\u0AA4: \u0AAE\u0ABE\u0AAB\u0AA4",
    headlines:
      "\u0AAE\u0AC1\u0A96\u0ACD\u0AAF \u0AB8\u0AAE\u0ABE\u0A9A\u0ABE\u0AB0",
    world: "\u0AB5\u0ABF\u0AB6\u0ACD\u0AB5",
    business: "\u0AB5\u0ACD\u0AAF\u0ABE\u0AAA\u0ABE\u0AB0",
    technology: "\u0A9F\u0AC7\u0A95\u0ACD\u0AA8\u0ACB\u0AB2\u0ACB\u0A9C\u0AC0",
    entertainment: "\u0AAE\u0AA8\u0ACB\u0AB0\u0A82\u0A9C\u0AA8",
    science: "\u0AB5\u0ABF\u0A9C\u0ACD\u0A9E\u0ABE\u0AA8",
    health: "\u0AB8\u0ACD\u0AB5\u0ABE\u0AB8\u0ACD\u0AA5\u0ACD\u0AAF",
    ai: "\u0A8F\u0A86\u0A88",
    bollywood: "\u0AAC\u0ACB\u0AB2\u0ABF\u0AB5\u0AC1\u0AA1",
    hollywood: "\u0AB9\u0ACB\u0AB2\u0ABF\u0AB5\u0AC1\u0AA1",
    movies: "\u0AAB\u0ABF\u0AB2\u0ACD\u0AAE\u0ACB",
    nation: "\u0AB0\u0ABE\u0AB7\u0ACD\u0A9F\u0ACD\u0AB0",
    space: "\u0A85\u0AB5\u0A95\u0ABE\u0AB6",
    education: "\u0AB6\u0ABF\u0A95\u0ACD\u0AB7\u0AA3",
    environment: "\u0AAA\u0AB0\u0ACD\u0AAF\u0ABE\u0AB5\u0AB0\u0AA3",
  },
  kn: {
    title:
      "\u0CA6\u0CC8\u0CA8\u0CBF\u0C95 \u0CB0\u0CBF\u0C95\u0CCB\u0CB0\u0CBE",
    tagline:
      "\u0CB8\u0CC1\u0CA6\u0CCD\u0CA6\u0CBF\u0CAF \u0CA8\u0C82\u0CAC\u0CBF\u0C95\u0CC6 \u0CAE\u0CC2\u0CB2",
    searchPlaceholder:
      "\u0CB8\u0CC1\u0CA6\u0CCD\u0CA6\u0CBF \u0CB9\u0CC1\u0CA1\u0CC1\u0C95\u0CBF...",
    featured: "\u0CB5\u0CBF\u0CB6\u0CC7\u0CB7",
    moreStories:
      "\u0C87\u0CA8\u0CCD\u0CA8\u0CB7\u0CCD\u0C9F\u0CC1 \u0C95\u0CA5\u0CC6\u0C97\u0CB3\u0CC1",
    readFullStory:
      "\u0CAA\u0CC2\u0CB0\u0CCD\u0CA3 \u0C95\u0CA5\u0CC6 \u0C93\u0CA6\u0CBF",
    continueReading:
      "\u0C93\u0CA6\u0CC1\u0CB5\u0CC1\u0CA6\u0CC1 \u0CAE\u0CC1\u0C82\u0CA6\u0CC1\u0CB5\u0CB0\u0CBF\u0CB8\u0CBF",
    read: "\u0C93\u0CA6\u0CBF",
    more: "\u0C87\u0CA8\u0CCD\u0CA8\u0CB7\u0CCD\u0C9F\u0CC1",
    filter: "\u0CAB\u0CBF\u0CB2\u0CCD\u0C9F\u0CB0\u0CCD",
    hidden: "\u0CAE\u0CB0\u0CC6\u0CAE\u0CBE\u0CA1\u0CBF\u0CA6",
    safeMode: "\u0CB8\u0CC1\u0CB0\u0C95\u0CCD\u0CB7\u0CBF\u0CA4",
    hiddenOnly:
      "\u0CAE\u0CB0\u0CC6\u0CAE\u0CBE\u0CA1\u0CBF\u0CA6 \u0CAE\u0CBE\u0CA4\u0CCD\u0CB0",
    all: "\u0C8E\u0CB2\u0CCD\u0CB2\u0CBE",
    blur: "\u0CAE\u0C82\u0CA6",
    on: "\u0C86\u0CA8\u0CCD",
    off: "\u0C86\u0CAB\u0CCD",
    contentFilters:
      "\u0CB5\u0CBF\u0CB7\u0CAF \u0CAB\u0CBF\u0CB2\u0CCD\u0C9F\u0CB0\u0CCD\u0C97\u0CB3\u0CC1",
    hideAdult: "18+ \u0CAE\u0CB0\u0CC6\u0CAE\u0CBE\u0CA1\u0CBF",
    hideViolence:
      "\u0CB9\u0CBF\u0C82\u0CB8\u0CC6 \u0CAE\u0CB0\u0CC6\u0CAE\u0CBE\u0CA1\u0CBF",
    apiLimitReached:
      "API \u0CAE\u0CBF\u0CA4\u0CBF \u0CAE\u0CC1\u0C97\u0CBF\u0CA6\u0CC6",
    tryAgainLater:
      "\u0CA8\u0C82\u0CA4\u0CB0 \u0CAA\u0CCD\u0CB0\u0CAF\u0CA4\u0CCD\u0CA8\u0CBF\u0CB8\u0CBF",
    retry:
      "\u0CAE\u0CA4\u0CCD\u0CA4\u0CC6 \u0CAA\u0CCD\u0CB0\u0CAF\u0CA4\u0CCD\u0CA8\u0CBF\u0CB8\u0CBF",
    noArticles:
      "\u0CB2\u0CC7\u0C96\u0CA8\u0C97\u0CB3\u0CC1 \u0C95\u0C82\u0CA1\u0CC1\u0CAC\u0C82\u0CA6\u0CBF\u0CB2\u0CCD\u0CB2",
    tryDifferent:
      "\u0CAC\u0CC7\u0CB0\u0CC6 \u0CB5\u0CB0\u0CCD\u0C97 \u0CAA\u0CCD\u0CB0\u0CAF\u0CA4\u0CCD\u0CA8\u0CBF\u0CB8\u0CBF",
    price: "\u0CAC\u0CC6\u0CB2\u0CC6: \u0C89\u0C9A\u0CBF\u0CA4",
    headlines:
      "\u0CB6\u0CC0\u0CB0\u0CCD\u0CB7\u0CBF\u0C95\u0CC6\u0C97\u0CB3\u0CC1",
    world: "\u0CB5\u0CBF\u0CB6\u0CCD\u0CB5",
    business: "\u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CBE\u0CB0",
    technology: "\u0CA4\u0C82\u0CA4\u0CCD\u0CB0\u0C9C\u0CCD\u0C9E\u0CBE\u0CA8",
    entertainment: "\u0CAE\u0CA8\u0CB0\u0C82\u0C9C\u0CA8\u0CC6",
    science: "\u0CB5\u0CBF\u0C9C\u0CCD\u0C9E\u0CBE\u0CA8",
    health: "\u0C86\u0CB0\u0CCB\u0C97\u0CCD\u0CAF",
    ai: "\u0C8E\u0C90",
    bollywood: "\u0CAC\u0CBE\u0CB2\u0CBF\u0CB5\u0CC1\u0CA1\u0CCD",
    hollywood: "\u0CB9\u0CBE\u0CB2\u0CBF\u0CB5\u0CC1\u0CA1\u0CCD",
    movies:
      "\u0C9A\u0CB2\u0CA8\u0C9A\u0CBF\u0CA4\u0CCD\u0CB0\u0C97\u0CB3\u0CC1",
    nation: "\u0CB0\u0CBE\u0CB7\u0CCD\u0C9F\u0CCD\u0CB0",
    space: "\u0CAC\u0CBE\u0CB9\u0CCD\u0CAF\u0CBE\u0C95\u0CBE\u0CB6",
    education: "\u0CB6\u0CBF\u0C95\u0CCD\u0CB7\u0CA3",
    environment: "\u0CAA\u0CB0\u0CBF\u0CB8\u0CB0",
  },
  ml: {
    title:
      "\u0D26\u0D48\u0D28\u0D3F\u0D15 \u0D31\u0D3F\u0D15\u0D4D\u0D15\u0D4B\u0D31",
    tagline:
      "\u0D35\u0D3E\u0D7C\u0D24\u0D4D\u0D24\u0D15\u0D33\u0D41\u0D1F\u0D46 \u0D35\u0D3F\u0D36\u0D4D\u0D35\u0D38\u0D4D\u0D24 \u0D09\u0D31\u0D35\u0D3F\u0D1F\u0D02",
    searchPlaceholder:
      "\u0D35\u0D3E\u0D7C\u0D24\u0D4D\u0D24\u0D15\u0D7E \u0D24\u0D3F\u0D30\u0D2F\u0D41\u0D15...",
    featured: "\u0D2A\u0D4D\u0D30\u0D24\u0D4D\u0D2F\u0D47\u0D15\u0D02",
    moreStories:
      "\u0D15\u0D42\u0D1F\u0D41\u0D24\u0D7D \u0D35\u0D3E\u0D7C\u0D24\u0D4D\u0D24\u0D15\u0D7E",
    readFullStory:
      "\u0D2A\u0D42\u0D7C\u0D23\u0D4D\u0D23 \u0D35\u0D3E\u0D7C\u0D24\u0D4D\u0D24 \u0D35\u0D3E\u0D2F\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15",
    continueReading:
      "\u0D35\u0D3E\u0D2F\u0D28 \u0D24\u0D41\u0D1F\u0D30\u0D41\u0D15",
    read: "\u0D35\u0D3E\u0D2F\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15",
    more: "\u0D15\u0D42\u0D1F\u0D41\u0D24\u0D7D",
    filter: "\u0D2B\u0D3F\u0D7D\u0D31\u0D4D\u0D31\u0D7C",
    hidden: "\u0D2E\u0D31\u0D1A\u0D4D\u0D1A\u0D24\u0D4D",
    safeMode: "\u0D38\u0D41\u0D30\u0D15\u0D4D\u0D37\u0D3F\u0D24\u0D02",
    hiddenOnly:
      "\u0D2E\u0D31\u0D1A\u0D4D\u0D1A\u0D24\u0D4D \u0D2E\u0D3E\u0D24\u0D4D\u0D30\u0D02",
    all: "\u0D0E\u0D32\u0D4D\u0D32\u0D3E\u0D02",
    blur: "\u0D2E\u0D19\u0D4D\u0D19\u0D7D",
    on: "\u0D13\u0D7A",
    off: "\u0D13\u0D2B\u0D4D\u0D2B\u0D4D",
    contentFilters:
      "\u0D09\u0D33\u0D4D\u0D33\u0D1F\u0D15\u0D4D\u0D15 \u0D2B\u0D3F\u0D7D\u0D31\u0D4D\u0D31\u0D31\u0D41\u0D15\u0D7E",
    hideAdult: "18+ \u0D2E\u0D31\u0D2F\u0D4D\u0D15\u0D4D\u0D15\u0D41\u0D15",
    hideViolence:
      "\u0D05\u0D15\u0D4D\u0D30\u0D2E\u0D02 \u0D2E\u0D31\u0D2F\u0D4D\u0D15\u0D4D\u0D15\u0D41\u0D15",
    apiLimitReached:
      "API \u0D2A\u0D30\u0D3F\u0D27\u0D3F \u0D24\u0D40\u0D7C\u0D28\u0D4D\u0D28\u0D41",
    tryAgainLater:
      "\u0D2A\u0D3F\u0D28\u0D4D\u0D28\u0D40\u0D1F\u0D4D \u0D36\u0D4D\u0D30\u0D2E\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15",
    retry:
      "\u0D35\u0D40\u0D23\u0D4D\u0D1F\u0D41\u0D02 \u0D36\u0D4D\u0D30\u0D2E\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15",
    noArticles:
      "\u0D32\u0D47\u0D16\u0D28\u0D19\u0D4D\u0D19\u0D7E \u0D15\u0D23\u0D4D\u0D1F\u0D46\u0D24\u0D4D\u0D24\u0D3F\u0D2F\u0D3F\u0D32\u0D4D\u0D32",
    tryDifferent:
      "\u0D35\u0D4D\u0D2F\u0D24\u0D4D\u0D2F\u0D38\u0D4D\u0D24 \u0D35\u0D3F\u0D2D\u0D3E\u0D17\u0D02 \u0D36\u0D4D\u0D30\u0D2E\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15",
    price: "\u0D35\u0D3F\u0D32: \u0D09\u0D1A\u0D3F\u0D24\u0D02",
    headlines: "\u0D36\u0D40\u0D7C\u0D37\u0D15\u0D19\u0D4D\u0D19\u0D7E",
    world: "\u0D32\u0D4B\u0D15\u0D02",
    business: "\u0D35\u0D4D\u0D2F\u0D3E\u0D2A\u0D3E\u0D30\u0D02",
    technology:
      "\u0D24\u0D3E\u0D28\u0D4D\u0D24\u0D4D\u0D30\u0D3F\u0D15\u0D35\u0D3F\u0D26\u0D4D\u0D2F",
    entertainment: "\u0D35\u0D3F\u0D28\u0D4B\u0D26\u0D02",
    science: "\u0D36\u0D3E\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02",
    health: "\u0D06\u0D30\u0D4B\u0D17\u0D4D\u0D2F\u0D02",
    ai: "\u0D0E\u0D10",
    bollywood: "\u0D2C\u0D4B\u0D33\u0D3F\u0D35\u0D41\u0D21\u0D4D",
    hollywood: "\u0D39\u0D4B\u0D33\u0D3F\u0D35\u0D41\u0D21\u0D4D",
    movies: "\u0D38\u0D3F\u0D28\u0D3F\u0D2E\u0D15\u0D7E",
    nation: "\u0D30\u0D3E\u0D37\u0D4D\u0D1F\u0D4D\u0D30\u0D02",
    space: "\u0D06\u0D15\u0D3E\u0D36\u0D02",
    education:
      "\u0D35\u0D3F\u0D26\u0D4D\u0D2F\u0D3E\u0D2D\u0D4D\u0D2F\u0D3E\u0D38\u0D02",
    environment: "\u0D2A\u0D30\u0D3F\u0D38\u0D4D\u0D25\u0D3F\u0D24\u0D3F",
  },
  pa: {
    title:
      "\u0A26\u0A48\u0A28\u0A3F\u0A15 \u0A30\u0A3F\u0A15\u0A4B\u0A30\u0A3E",
    tagline:
      "\u0A16\u0A2C\u0A30\u0A3E\u0A02 \u0A26\u0A3E \u0A2D\u0A30\u0A4B\u0A38\u0A47\u0A2F\u0A4B\u0A17 \u0A38\u0A30\u0A4B\u0A24",
    searchPlaceholder:
      "\u0A16\u0A2C\u0A30\u0A3E\u0A02 \u0A32\u0A71\u0A2D\u0A4B...",
    featured: "\u0A35\u0A3F\u0A36\u0A47\u0A36",
    moreStories: "\u0A39\u0A4B\u0A30 \u0A16\u0A2C\u0A30\u0A3E\u0A02",
    readFullStory:
      "\u0A2A\u0A42\u0A30\u0A40 \u0A16\u0A2C\u0A30 \u0A2A\u0A5C\u0A4D\u0A39\u0A4B",
    continueReading:
      "\u0A2A\u0A5C\u0A4D\u0A39\u0A28\u0A3E \u0A1C\u0A3E\u0A30\u0A40 \u0A30\u0A71\u0A16\u0A4B",
    read: "\u0A2A\u0A5C\u0A4D\u0A39\u0A4B",
    more: "\u0A39\u0A4B\u0A30",
    filter: "\u0A2B\u0A3F\u0A32\u0A1F\u0A30",
    hidden: "\u0A32\u0A41\u0A15\u0A3F\u0A06",
    safeMode: "\u0A38\u0A41\u0A30\u0A71\u0A16\u0A3F\u0A05\u0A24",
    hiddenOnly: "\u0A38\u0A3F\u0A30\u0A2B\u0A3C \u0A32\u0A41\u0A15\u0A47",
    all: "\u0A38\u0A2D",
    blur: "\u0A27\u0A41\u0A70\u0A26\u0A32\u0A3E",
    on: "\u0A1A\u0A3E\u0A32\u0A42",
    off: "\u0A2C\u0A70\u0A26",
    contentFilters:
      "\u0A38\u0A2E\u0A71\u0A17\u0A30\u0A40 \u0A2B\u0A3F\u0A32\u0A1F\u0A30",
    hideAdult: "18+ \u0A32\u0A41\u0A15\u0A3E\u0A13",
    hideViolence:
      "\u0A39\u0A3F\u0A70\u0A38\u0A3E \u0A32\u0A41\u0A15\u0A3E\u0A13",
    apiLimitReached: "API \u0A38\u0A40\u0A2E\u0A3E \u0A2A\u0A42\u0A30\u0A40",
    tryAgainLater:
      "\u0A2C\u0A3E\u0A05\u0A26 \u0A35\u0A3F\u0A71\u0A1A \u0A15\u0A4B\u0A36\u0A3F\u0A36 \u0A15\u0A30\u0A4B",
    retry:
      "\u0A26\u0A41\u0A2C\u0A3E\u0A30\u0A3E \u0A15\u0A4B\u0A36\u0A3F\u0A36",
    noArticles:
      "\u0A15\u0A4B\u0A08 \u0A32\u0A47\u0A16 \u0A28\u0A39\u0A40\u0A02",
    tryDifferent:
      "\u0A35\u0A71\u0A16\u0A30\u0A40 \u0A38\u0A3C\u0A4D\u0A30\u0A47\u0A23\u0A40 \u0A05\u0A1C\u0A3C\u0A2E\u0A3E\u0A13",
    price: "\u0A15\u0A40\u0A2E\u0A24: \u0A2E\u0A41\u0A2B\u0A3C\u0A24",
    headlines: "\u0A38\u0A41\u0A30\u0A16\u0A40\u0A06\u0A02",
    world: "\u0A26\u0A41\u0A28\u0A40\u0A06",
    business: "\u0A15\u0A3E\u0A30\u0A4B\u0A2C\u0A3E\u0A30",
    technology: "\u0A24\u0A15\u0A28\u0A3E\u0A32\u0A4B\u0A1C\u0A40",
    entertainment: "\u0A2E\u0A28\u0A4B\u0A30\u0A70\u0A1C\u0A28",
    science: "\u0A35\u0A3F\u0A17\u0A3F\u0A06\u0A28",
    health: "\u0A38\u0A3F\u0A39\u0A24",
    ai: "\u0A0F\u0A06\u0A08",
    bollywood: "\u0A2C\u0A3E\u0A32\u0A40\u0A35\u0A41\u0A71\u0A21",
    hollywood: "\u0A39\u0A3E\u0A32\u0A40\u0A35\u0A41\u0A71\u0A21",
    movies: "\u0A2B\u0A3F\u0A32\u0A2E\u0A3E\u0A02",
    nation: "\u0A26\u0A47\u0A38\u0A3C",
    space: "\u0A2A\u0A41\u0A32\u0A3E\u0A5C",
    education: "\u0A38\u0A3F\u0A71\u0A16\u0A3F\u0A06",
    environment: "\u0A35\u0A3E\u0A24\u0A3E\u0A35\u0A30\u0A28",
  },
  ur: {
    title:
      "\u0631\u0648\u0632\u0627\u0646\u06C1 \u0631\u06CC\u06A9\u0648\u0631\u0627",
    tagline:
      "\u062E\u0628\u0631\u0648\u06BA \u06A9\u0627 \u0642\u0627\u0628\u0644 \u0627\u0639\u062A\u0645\u0627\u062F \u0630\u0631\u06CC\u0639\u06C1",
    searchPlaceholder:
      "\u062E\u0628\u0631\u06CC\u06BA \u062A\u0644\u0627\u0634 \u06A9\u0631\u06CC\u06BA...",
    featured: "\u062E\u0627\u0635",
    moreStories: "\u0645\u0632\u06CC\u062F \u062E\u0628\u0631\u06CC\u06BA",
    readFullStory:
      "\u0645\u06A9\u0645\u0644 \u062E\u0628\u0631 \u067E\u0691\u06BE\u06CC\u06BA",
    continueReading:
      "\u067E\u0691\u06BE\u0646\u0627 \u062C\u0627\u0631\u06CC \u0631\u06A9\u06BE\u06CC\u06BA",
    read: "\u067E\u0691\u06BE\u06CC\u06BA",
    more: "\u0645\u0632\u06CC\u062F",
    filter: "\u0641\u0644\u0679\u0631",
    hidden: "\u0686\u06BE\u067E\u0627 \u06C1\u0648\u0627",
    safeMode: "\u0645\u062D\u0641\u0648\u0638",
    hiddenOnly: "\u0635\u0631\u0641 \u0686\u06BE\u067E\u06D2",
    all: "\u0633\u0628",
    blur: "\u062F\u06BE\u0646\u062F\u0644\u0627",
    on: "\u0622\u0646",
    off: "\u0622\u0641",
    contentFilters: "\u0645\u0648\u0627\u062F \u0641\u0644\u0679\u0631\u0632",
    hideAdult: "18+ \u0686\u06BE\u067E\u0627\u0626\u06CC\u06BA",
    hideViolence:
      "\u062A\u0634\u062F\u062F \u0686\u06BE\u067E\u0627\u0626\u06CC\u06BA",
    apiLimitReached: "API \u062D\u062F \u067E\u0648\u0631\u06CC",
    tryAgainLater:
      "\u0628\u0639\u062F \u0645\u06CC\u06BA \u06A9\u0648\u0634\u0634 \u06A9\u0631\u06CC\u06BA",
    retry: "\u062F\u0648\u0628\u0627\u0631\u06C1 \u06A9\u0648\u0634\u0634",
    noArticles:
      "\u06A9\u0648\u0626\u06CC \u0645\u0636\u0645\u0648\u0646 \u0646\u06C1\u06CC\u06BA",
    tryDifferent:
      "\u062F\u0648\u0633\u0631\u06CC \u0632\u0645\u0631\u06C1 \u0622\u0632\u0645\u0627\u0626\u06CC\u06BA",
    price: "\u0642\u06CC\u0645\u062A: \u0645\u0641\u062A",
    headlines: "\u0633\u0631\u062E\u06CC\u0627\u06BA",
    world: "\u062F\u0646\u06CC\u0627",
    business: "\u06A9\u0627\u0631\u0648\u0628\u0627\u0631",
    technology: "\u0679\u06CC\u06A9\u0646\u0627\u0644\u0648\u062C\u06CC",
    entertainment: "\u062A\u0641\u0631\u06CC\u062D",
    science: "\u0633\u0627\u0626\u0646\u0633",
    health: "\u0635\u062D\u062A",
    ai: "\u0627\u06D2 \u0622\u0626\u06CC",
    bollywood: "\u0628\u0627\u0644\u06CC \u0648\u0688",
    hollywood: "\u06C1\u0627\u0644\u06CC \u0648\u0688",
    movies: "\u0641\u0644\u0645\u06CC\u06BA",
    nation: "\u0642\u0648\u0645",
    space: "\u062E\u0644\u0627",
    education: "\u062A\u0639\u0644\u06CC\u0645",
    environment: "\u0645\u0627\u062D\u0648\u0644\u06CC\u0627\u062A",
  },
  kok: {
    title: "दैनिक रिकोरा",
    tagline: "खबरांचो विश्वासू स्रोत",
    searchPlaceholder: "खबरो सोदात...",
    featured: "विशेश",
    moreStories: "आनीक खबरो",
    readFullStory: "पुराय खबर वाचात",
    continueReading: "वाचूंक सुरू करात",
    read: "वाचात",
    more: "आनीक",
    filter: "फिल्टर",
    hidden: "लिपयल्लें",
    safeMode: "सुरक्षीत",
    hiddenOnly: "फकत लिपयल्लें",
    all: "सगळें",
    blur: "धूसर",
    on: "चालू",
    off: "बंद",
    contentFilters: "सामग्री फिल्टर",
    hideAdult: "18+ लिपयात",
    hideViolence: "हिंसा लिपयात",
    apiLimitReached: "API मर्यादा संपली",
    tryAgainLater: "उपरांत प्रयत्न करात",
    retry: "परत प्रयत्न",
    noArticles: "खबरो मेळ्ळ्यो ना",
    tryDifferent: "वेगळो विभाग पळयात",
    price: "मोल: फुकट",
    headlines: "मुखेल खबरो",
    world: "जग",
    business: "वेपार",
    technology: "तंत्रज्ञान",
    entertainment: "मनरंजन",
    science: "विज्ञान",
    health: "भलायकी",
    ai: "एआय",
    bollywood: "बॉलीवूड",
    hollywood: "हॉलीवूड",
    movies: "फिल्मो",
    nation: "देश",
    space: "अंतराळ",
    education: "शिक्षण",
    environment: "पर्यावरण",
  },
};

/* ================= CATEGORIES (NO SPORTS) ================= */
const categoryKeys = [
  "headlines",
  "world",
  "business",
  "technology",
  "entertainment",
  "science",
  "health",
  "ai",
];
const moreCategoryKeys = [
  "bollywood",
  "hollywood",
  "movies",
  "nation",
  "space",
  "education",
  "environment",
];

const categoryQueries = {
  headlines: "breaking news india",
  world: "world",
  business: "business",
  technology: "technology",
  entertainment: "entertainment",
  science: "science",
  health: "health",
  ai: "artificial intelligence",
  bollywood: "bollywood",
  hollywood: "hollywood",
  movies: "movies",
  nation: "india politics",
  space: "space science",
  education: "education india",
  environment: "environment climate",
};

const categoryIcons = {
  headlines: "\u{1F4F0}",
  world: "\u{1F30D}",
  business: "\u{1F4BC}",
  technology: "\u{1F4BB}",
  entertainment: "\u{1F3AC}",
  science: "\u{1F52C}",
  health: "\u{1F3E5}",
  ai: "\u{1F916}",
  bollywood: "\u{1F3A5}",
  hollywood: "\u{1F3AC}",
  movies: "\u{1F37F}",
  nation: "\u{1F1EE}\u{1F1F3}",
  space: "\u{1F680}",
  education: "\u{1F393}",
  environment: "\u{1F33F}",
};

/* ================= AI KEYWORDS ================= */
const ADULT = ["sex", "rape", "porn", "nude", "explicit"];
const ACCIDENT = [
  "accident",
  "death",
  "killed",
  "murder",
  "blast",
  "explosion",
  "violence",
];

/* ================= ADMIN SETTINGS ================= */

export default function News() {
  const [adminSettings, setAdminSettings] = useState({
  allowAdult: false,
  allowAccident: false,
  enableNews: true,
});


  useEffect(() => {
    const loadSettings = () => {
      const stored = localStorage.getItem("adminSettings");
      if (stored) {
        setAdminSettings(JSON.parse(stored));
      }
    };

    loadSettings(); // initial load
    window.addEventListener("adminSettingsUpdated", loadSettings);

    return () => {
      window.removeEventListener("adminSettingsUpdated", loadSettings);
    };
  }, []);


  const [activeCategory, setActiveCategory] = useState(
    JSON.parse(localStorage.getItem("newsCategory")) || {
      key: "headlines",
      query: "breaking news india",
    }
  );

  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    const saved = localStorage.getItem("newsLanguage");
    return saved ? JSON.parse(saved) : indianLanguages[0];
  });

  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const langRef = useRef(null);

  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem("newsFilters");
    return saved ? JSON.parse(saved) : { hideAdult: true, hideAccident: true };
  });

  const [showHidden, setShowHidden] = useState(
    () => JSON.parse(localStorage.getItem("showHidden")) || false
  );
  const [blurHidden, setBlurHidden] = useState(
    () => JSON.parse(localStorage.getItem("blurHidden")) ?? true
  );
  const [viewHiddenOnly, setViewHiddenOnly] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const filterRef = useRef(null);
  const moreRef = useRef(null);

  // Get translation for current language
  const t = translations[selectedLanguage.code] || translations.en;

  // Get current date
  const currentDate = new Date().toLocaleDateString(
    selectedLanguage.code === "en" ? "en-IN" : `${selectedLanguage.code}-IN`,
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  useEffect(() => {
    localStorage.setItem("showHidden", JSON.stringify(showHidden));
    localStorage.setItem("blurHidden", JSON.stringify(blurHidden));
  }, [showHidden, blurHidden]);

  useEffect(() => {
    localStorage.setItem("newsCategory", JSON.stringify(activeCategory));
    localStorage.setItem("newsFilters", JSON.stringify(filters));
    localStorage.setItem("newsLanguage", JSON.stringify(selectedLanguage));
  }, [activeCategory, filters, selectedLanguage]);

  useEffect(() => {
    const close = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target))
        setShowFilter(false);
      if (moreRef.current && !moreRef.current.contains(e.target))
        setShowMore(false);
      if (langRef.current && !langRef.current.contains(e.target))
        setShowLangDropdown(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  /* ---------- VOICE CATEGORY DETECTION ---------- */
  const voiceCategoryMap = {
    // English keywords
    headlines: "headlines",
    headline: "headlines",
    breaking: "headlines",
    "breaking news": "headlines",
    world: "world",
    international: "world",
    global: "world",
    business: "business",
    economy: "business",
    market: "business",
    stock: "business",
    technology: "technology",
    tech: "technology",
    gadget: "technology",
    software: "technology",
    entertainment: "entertainment",
    celebrity: "entertainment",
    showbiz: "entertainment",
    science: "science",
    scientific: "science",
    research: "science",
    health: "health",
    medical: "health",
    medicine: "health",
    doctor: "health",
    hospital: "health",
    ai: "ai",
    "artificial intelligence": "ai",
    "machine learning": "ai",
    bollywood: "bollywood",
    "hindi movies": "bollywood",
    "hindi film": "bollywood",
    hollywood: "hollywood",
    "english movies": "hollywood",
    movies: "movies",
    film: "movies",
    cinema: "movies",
    nation: "nation",
    india: "nation",
    politics: "nation",
    government: "nation",
    space: "space",
    nasa: "space",
    isro: "space",
    rocket: "space",
    satellite: "space",
    education: "education",
    school: "education",
    college: "education",
    university: "education",
    exam: "education",
    environment: "environment",
    climate: "environment",
    pollution: "environment",
    nature: "environment",
    // Hindi keywords
    स्वास्थ्य: "health",
    समाचार: "headlines",
    खबर: "headlines",
    व्यापार: "business",
    तकनीक: "technology",
    मनोरंजन: "entertainment",
    विज्ञान: "science",
    शिक्षा: "education",
    अंतरिक्ष: "space",
  };

  const detectCategoryFromVoice = (text) => {
    const lowerText = text.toLowerCase();
    // Check for exact category matches first
    const allCategories = [...categoryKeys, ...moreCategoryKeys];
    for (const cat of allCategories) {
      if (lowerText.includes(cat)) {
        return { key: cat, query: categoryQueries[cat] };
      }
    }
    // Check for keyword matches
    for (const [keyword, category] of Object.entries(voiceCategoryMap)) {
      if (lowerText.includes(keyword)) {
        return { key: category, query: categoryQueries[category] };
      }
    }
    return null; // No category match, use as search query
  };

  /* ---------- VOICE SEARCH ---------- */
  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice search not supported");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    const langMap = {
      en: "en-IN",
      hi: "hi-IN",
      ta: "ta-IN",
      te: "te-IN",
      bn: "bn-IN",
      mr: "mr-IN",
      gu: "gu-IN",
      kn: "kn-IN",
      ml: "ml-IN",
      pa: "pa-IN",
      ur: "ur-IN",
      kok: "kok-IN",
    };
    recognition.lang = langMap[selectedLanguage.code] || "en-IN";
    recognition.interimResults = false;
    setIsListening(true);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setSearchText(text);

      // Try to detect category from voice input
      const detectedCategory = detectCategoryFromVoice(text);
      if (detectedCategory) {
        // Switch to detected category
        setActiveCategory({
          ...detectedCategory,
          voiceLang: selectedLanguage.code,
        });
      } else {
        // Use as search query
        setActiveCategory({
          key: "search",
          query: text,
          searchTerm: text,
          voiceLang: selectedLanguage.code,
        });
      }
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  /* ---------- FETCH NEWS ---------- */
  useEffect(() => {
    setLoading(true);
    setApiError(false);
    const q = encodeURIComponent(activeCategory.query);

    // Use voice language if available (from voice search), otherwise use English
    const fetchLang = activeCategory.voiceLang || "en";

    // Language mapping for GNews API (supports: ar, zh, nl, en, fr, de, el, he, hi, it, ja, ml, mr, no, pt, ro, ru, es, sv, ta, te, uk)
    const gnewsLangMap = {
      en: "en",
      hi: "hi",
      ta: "ta",
      te: "te",
      ml: "ml",
      mr: "mr",
      bn: "en",
      gu: "en",
      kn: "en",
      pa: "en",
      ur: "en",
      kok: "en",
    };
    const gnewsLang = gnewsLangMap[fetchLang] || "en";

    const gnewsURL = `https://gnews.io/api/v4/search?q=${q}&lang=${gnewsLang}&country=in&max=15&apikey=${GNEWS_KEY}`;
    const currentsURL = `https://api.currentsapi.services/v1/search?keywords=${q}&language=${gnewsLang}&apiKey=${CURRENTS_KEY}`;

    fetch(gnewsURL)
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => {
        setArticles(d.articles || []);
        setLoading(false);
      })
      .catch(() => {
        fetch(currentsURL)
          .then((r) => r.json())
          .then((d) => {
            setArticles(d.news || []);
            setLoading(false);
          })
          .catch(() => {
            setApiError(true);
            setLoading(false);
          });
      });
  }, [activeCategory]);

  /* ---------- AI FILTERING ---------- */
  const processed = articles.map((a) => {
    const text = `${a.title} ${a.description || ""}`.toLowerCase();
    const isAdult = ADULT.some((k) => text.includes(k));
    const isAccident = ACCIDENT.some((k) => text.includes(k));
    const adminBlock =
      (!adminSettings.allowAdult && isAdult) ||
      (!adminSettings.allowAccident && isAccident);
    return {
      ...a,
      isHidden:
        adminBlock ||
        (filters.hideAdult && isAdult) ||
        (filters.hideAccident && isAccident),
    };
  });

  /* ---------- FILTERING LOGIC ---------- */
  // viewHiddenOnly: Show ONLY adult/violence news (real-time from API)
  // showHidden=false (Safe Mode ON): Hide adult/violence news
  // showHidden=true (Safe Mode OFF): Show all news
  const visibleArticles = viewHiddenOnly
    ? processed.filter((a) => a.isHidden)
    : showHidden
    ? processed
    : processed.filter((a) => !a.isHidden);

  const featuredArticle = visibleArticles[0];
  const secondaryArticles = visibleArticles.slice(1, 3);
  const remainingArticles = visibleArticles.slice(3);

  if (adminSettings.enableNews === false) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="glass-card p-8 text-center">
          <span className="text-5xl mb-4 block">{"\u{1F6AB}"}</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            News Disabled
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            News section has been disabled by the administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/50 to-white dark:from-gray-900 dark:to-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ============ NEWSPAPER MASTHEAD ============ */}
        <header className="text-center border-b-4 border-double border-gray-800 dark:border-gray-300 pb-4 mb-6">
          <p className="text-xs tracking-[0.3em] text-gray-500 dark:text-gray-400 uppercase mb-2">
            {currentDate}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-black tracking-tight text-gray-900 dark:text-white">
            {t.title}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 italic">
            "{t.tagline}"
          </p>
          <div className="flex justify-center gap-8 mt-3 text-xs text-gray-500 dark:text-gray-400">
            <span>Vol. MMXXV</span>
            <span>|</span>
            <span>{selectedLanguage.native}</span>
            <span>|</span>
            <span>{t.price}</span>
          </div>
        </header>

        {/* ============ TOOLBAR ============ */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex gap-2 flex-wrap">
            {/* Safe Mode Button - Only visible when Allow 18+ is ON in admin settings */}
            {adminSettings.allowAdult && (
              <button
                onClick={() => {
                  setShowHidden(!showHidden);
                  setViewHiddenOnly(false);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  !showHidden
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {!showHidden ? "\u{1F512}" : "\u{1F513}"} {t.safeMode}{" "}
                {!showHidden ? t.on : t.off}
              </button>
            )}
            {/* Hidden Only Button - Only visible when Allow 18+ is ON and Safe Mode is OFF */}
            {adminSettings.allowAdult && showHidden && (
              <button
                onClick={() => setViewHiddenOnly(!viewHiddenOnly)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  viewHiddenOnly
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {"\u{1F51E}"} {t.hiddenOnly} {viewHiddenOnly ? t.on : t.off}
              </button>
            )}
            {/* Blur Button - Only visible when Allow 18+ is ON and viewing hidden content */}
            {adminSettings.allowAdult && (showHidden || viewHiddenOnly) && (
              <button
                onClick={() => setBlurHidden(!blurHidden)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  blurHidden
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
              >
                {t.blur} {blurHidden ? t.on : t.off}
              </button>
            )}
            {/* Filter dropdown - Only visible when Allow 18+ OR Allow Violence is ON */}
            {(adminSettings.allowAdult || adminSettings.allowAccident) && (
              <div ref={filterRef} className="relative">
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    showFilter
                      ? "bg-gray-800 dark:bg-white text-white dark:text-gray-900"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {"\u{2699}"} {t.filter}
                </button>
                {showFilter && (
                  <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-4 z-[100]">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
                      {t.contentFilters}
                    </h4>
                    {/* Hide Adult filter - Only visible when Allow 18+ is ON */}
                    {adminSettings.allowAdult && (
                      <label className="flex items-center gap-2 py-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.hideAdult}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              hideAdult: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {t.hideAdult}
                        </span>
                      </label>
                    )}
                    {/* Hide Violence filter - Only visible when Allow Violence is ON */}
                    {adminSettings.allowAccident && (
                      <label className="flex items-center gap-2 py-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.hideAccident}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              hideAccident: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {t.hideViolence}
                        </span>
                      </label>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex gap-2 w-full lg:w-auto">
            <div className="flex-1 lg:w-64 relative">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchText.trim())
                    setActiveCategory({
                      key: "search",
                      query: searchText,
                      searchTerm: searchText,
                    });
                }}
                placeholder={t.searchPlaceholder}
                className="w-full px-4 py-2.5 pl-10 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                {"\u{1F50D}"}
              </span>
            </div>

            {/* Language Selector */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  showLangDropdown
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <span className="text-base">{"\u{1F310}"}</span>
                <span className="hidden sm:inline">
                  {selectedLanguage.native}
                </span>
                <span className="sm:hidden">
                  {selectedLanguage.code.toUpperCase()}
                </span>
                <span
                  className={`text-xs transition-transform ${
                    showLangDropdown ? "rotate-180" : ""
                  }`}
                >
                  {"\u{25BC}"}
                </span>
              </button>
              {showLangDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden z-[100] animate-fade-in">
                  <div className="p-2 border-b border-gray-100 dark:border-gray-800">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 px-2">
                      {"\u{1F1EE}\u{1F1F3}"} Indian Languages
                    </p>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {indianLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm flex items-center justify-between hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors ${
                          selectedLanguage.code === lang.code
                            ? "bg-indigo-50 dark:bg-indigo-900/30"
                            : ""
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-lg">{lang.native}</span>
                          <span className="text-gray-500 dark:text-gray-400">
                            ({lang.label})
                          </span>
                        </span>
                        {selectedLanguage.code === lang.code && (
                          <span className="text-indigo-600 dark:text-indigo-400">
                            {"\u{2713}"}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={startVoiceSearch}
              className={`px-4 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                isListening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
              title={`Voice search`}
            >
              <span className="text-lg">{"\u{1F3A4}"}</span>
            </button>
          </div>
        </div>

        {/* ============ CATEGORY NAV ============ */}
        <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            {/* Scrollable category buttons */}
            <div className="flex gap-2 overflow-x-auto pb-2 flex-1">
              {categoryKeys.map((key) => (
                <button
                  key={key}
                  onClick={() =>
                    setActiveCategory({ key, query: categoryQueries[key] })
                  }
                  className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                    activeCategory.key === key
                      ? "border-red-600 text-red-600 dark:text-red-400"
                      : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {t[key]}
                </button>
              ))}
            </div>
            {/* More button - outside scroll container */}
            <div ref={moreRef} className="relative flex-shrink-0 pb-2">
              <button
                onClick={() => setShowMore(!showMore)}
                className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                  showMore
                    ? "border-red-600 text-red-600"
                    : "border-transparent text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                }`}
              >
                {t.more} {"\u{25BC}"}
              </button>
              {/* More dropdown */}
              {showMore && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl z-[200] animate-fade-in">
                  {moreCategoryKeys.map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveCategory({ key, query: categoryQueries[key] });
                        setShowMore(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center gap-2 first:rounded-t-lg last:rounded-b-lg"
                    >
                      <span>{categoryIcons[key]}</span> {t[key]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search badge */}
        {activeCategory.key === "search" && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              {"\u{1F50D}"} {activeCategory.searchTerm}
              <button
                onClick={() =>
                  setActiveCategory({
                    key: "headlines",
                    query: categoryQueries.headlines,
                  })
                }
                className="hover:text-red-500"
              >
                {"\u{2715}"}
              </button>
            </span>
          </div>
        )}

        {/* ============ NEWSPAPER CONTENT ============ */}
        {loading ? (
          <NewspaperSkeleton />
        ) : apiError ? (
          <div className="text-center py-16 border border-gray-200 dark:border-gray-700 rounded-lg">
            <span className="text-5xl mb-4 block">{"\u{26A0}"}</span>
            <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-2">
              {t.apiLimitReached}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              {t.tryAgainLater}
            </p>
            <button
              onClick={() => setActiveCategory({ ...activeCategory })}
              className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium"
            >
              {t.retry}
            </button>
          </div>
        ) : visibleArticles.length === 0 ? (
          <div className="text-center py-16 border border-gray-200 dark:border-gray-700 rounded-lg">
            <span className="text-5xl mb-4 block">{"\u{1F4ED}"}</span>
            <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-2">
              {t.noArticles}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">{t.tryDifferent}</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {featuredArticle && (
                <div className="lg:col-span-2">
                  <FeaturedArticle
                    article={featuredArticle}
                    isBlurred={
                      featuredArticle.isHidden && showHidden && blurHidden
                    }
                    t={t}
                  />
                </div>
              )}
              <div className="space-y-4">
                {secondaryArticles.map((article, i) => (
                  <SecondaryArticle
                    key={i}
                    article={article}
                    isBlurred={article.isHidden && showHidden && blurHidden}
                    t={t}
                  />
                ))}
              </div>
            </div>

            {remainingArticles.length > 0 && (
              <div className="flex items-center gap-4 py-4">
                <div className="flex-1 border-t border-gray-300 dark:border-gray-700" />
                <span className="text-sm font-serif font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {t.moreStories}
                </span>
                <div className="flex-1 border-t border-gray-300 dark:border-gray-700" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {remainingArticles.map((article, i) => (
                <ColumnArticle
                  key={i}
                  article={article}
                  isBlurred={article.isHidden && showHidden && blurHidden}
                  t={t}
                />
              ))}
            </div>
          </div>
        )}

        <footer className="mt-12 pt-6 border-t-2 border-gray-800 dark:border-gray-300 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {"\u00A9"} {new Date().getFullYear()} {t.title}
          </p>
        </footer>
      </div>
    </div>
  );
}

/* ============ FEATURED ARTICLE ============ */
function FeaturedArticle({ article, isBlurred, t }) {
  return (
    <article className={`group ${isBlurred ? "blur-md select-none" : ""}`}>
      {article.image && (
        <div className="relative overflow-hidden mb-4">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-72 sm:h-96 object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <span className="inline-block px-2 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider mb-2">
              {t.featured}
            </span>
          </div>
        </div>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-3 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
        {article.title}
      </h2>
      {article.description && (
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4 text-base">
          {article.description}
        </p>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          {article.source && (
            <span className="font-medium">
              {article.source.name || article.source}
            </span>
          )}
          {article.publishedAt && (
            <>
              <span>{"\u2022"}</span>
              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            </>
          )}
        </div>
        {!isBlurred && (
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="text-red-600 dark:text-red-400 font-semibold text-sm hover:underline"
          >
            {t.readFullStory} {"\u{2192}"}
          </a>
        )}
      </div>
    </article>
  );
}

/* ============ SECONDARY ARTICLE ============ */
function SecondaryArticle({ article, isBlurred, t }) {
  return (
    <article
      className={`group border-b border-gray-200 dark:border-gray-700 pb-4 ${
        isBlurred ? "blur-md select-none" : ""
      }`}
    >
      <div className="flex gap-4">
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="w-24 h-24 object-cover flex-shrink-0 grayscale-[30%] group-hover:grayscale-0 transition-all"
          />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-base font-bold text-gray-900 dark:text-white leading-snug mb-2 line-clamp-3 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
            {article.title}
          </h3>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {article.source && (
              <span>{article.source.name || article.source}</span>
            )}
          </div>
        </div>
      </div>
      {!isBlurred && (
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-red-600 dark:text-red-400 font-medium mt-2 inline-block hover:underline"
        >
          {t.continueReading} {"\u{2192}"}
        </a>
      )}
    </article>
  );
}

/* ============ COLUMN ARTICLE ============ */
function ColumnArticle({ article, isBlurred, t }) {
  return (
    <article className={`group ${isBlurred ? "blur-md select-none" : ""}`}>
      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-40 object-cover mb-3 grayscale-[30%] group-hover:grayscale-0 transition-all"
        />
      )}
      <h4 className="font-serif text-sm font-bold text-gray-900 dark:text-white leading-snug mb-2 line-clamp-3 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
        {article.title}
      </h4>
      {article.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
          {article.description}
        </p>
      )}
      <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
        <span>{article.source?.name || article.source || "News"}</span>
        {!isBlurred && (
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="text-red-600 dark:text-red-400 font-medium hover:underline"
          >
            {t.read} {"\u{2192}"}
          </a>
        )}
      </div>
    </article>
  );
}

/* ============ NEWSPAPER SKELETON ============ */
function NewspaperSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-72 sm:h-96 bg-gray-200 dark:bg-gray-800 rounded" />
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
        </div>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex gap-4 border-b border-gray-200 dark:border-gray-700 pb-4"
            >
              <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-3">
            <div className="h-40 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

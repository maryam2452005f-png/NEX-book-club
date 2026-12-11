import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  BookOpenCheck,
  BookMarked,
  CalendarDays,
  Check,
  Compass,
  Flame,
  Globe2,
  Heart,
  Lightbulb,
  Menu,
  MessageCircle,
  Mic2,
  NotebookPen,
  Quote,
  Sparkles,
  Star,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

type Language = "ar" | "en";

const icons: LucideIcon[] = [BookOpen, Quote, Star, Mic2, Flame, BookOpenCheck, Lightbulb];
const groupIcons: LucideIcon[] = [Users, BookOpen, Mic2, NotebookPen];
const roleIcons: LucideIcon[] = [Compass, ArrowUpRight, BookMarked, MessageCircle, Heart, NotebookPen, Sparkles, Globe2, CalendarDays];
const toolIcons: LucideIcon[] = [MessageCircle, Globe2, NotebookPen, Users, BookOpen];

const content = {
  en: {
    langName: "العربية",
    topLine: "A reading community for curious minds · NEX EGYPT",
    nav: ["The club", "How it works", "First month", "Our people", "Activities"],
    join: "Join the club",
    eyebrow: "NEX EGYPT PRESENTS · AN ONLINE READING COMMUNITY",
    heroLines: ["Read more.", "Think deeper.", "Grow together."],
    heroBody: "A welcoming space for young readers to turn one book a month into better questions, meaningful conversations, and ideas worth carrying into everyday life.",
    heroPrimary: "Find your next chapter",
    heroSecondary: "Explore the club",
    heroFoot: "No reading experience needed. Just bring your curiosity.",
    heroImageAlt: "An open book and a lilac arch in a warm editorial collage",
    facts: [
      { big: "01", small: "shared book / month" },
      { big: "01", small: "weekly discussion" },
      { big: "100%", small: "online & open to all" },
    ],
    aboutKicker: "A club, not a checklist",
    aboutTitle: "A little reading can open up a bigger world.",
    aboutBody: "New Book Club brings young people together around books—not to race through pages, but to notice, question, share, and grow. Whether you read every day or are choosing your very first book, there’s room for you here.",
    values: [
      { title: "Build a reading habit", body: "Small, steady pages. A shared rhythm that makes it easier to keep going." },
      { title: "Think beyond the page", body: "Explore ideas, challenge assumptions, and practise critical thinking together." },
      { title: "Make space for every voice", body: "Listen well, express your view, and learn from perspectives different from yours." },
    ],
    cadenceKicker: "One book. A whole month of momentum.",
    cadenceTitle: "A rhythm you can actually keep.",
    cadenceBody: "The club is fully online, so you can join from wherever you are. A clear reading plan makes each week feel manageable; the conversation makes it memorable.",
    steps: [
      { no: "01", title: "Choose the book", body: "One new title each month, selected with the community and matched to a realistic reading pace." },
      { no: "02", title: "Read in small steps", body: "A simple weekly plan, plus quotes and ideas to keep the pages moving." },
      { no: "03", title: "Meet & discuss", body: "Weekly online conversations where curiosity matters more than having the “right” answer." },
      { no: "04", title: "Take it with you", body: "Close the month with a review, a reflection, and one idea to try beyond the book." },
    ],
    bookKicker: "The first chapter starts with a choice",
    bookTitle: "Ideas for our first book.",
    bookIntro: "A starter shortlist—not a final decision. Members can help choose the first Book of the Month. Our friendly first-cycle recommendation is The Little Prince: short, welcoming, and full of questions worth discussing.",
    shortlistLabel: "MEMBER SHORTLIST · CYCLE 01",
    shortlist: [
      { title: "The Little Prince", arabic: "الأمير الصغير", author: "Antoine de Saint-Exupéry", note: "A short, imaginative beginning for readers at every level.", prompt: "What do we miss when we grow up?", tag: "Our starter pick" },
      { title: "The Alchemist", arabic: "الخيميائي", author: "Paulo Coelho", note: "An accessible journey through purpose, courage, and choice.", prompt: "How do we recognise a goal worth following?", tag: "A journey of ideas" },
      { title: "Atomic Habits", arabic: "العادات الذرية", author: "James Clear", note: "Practical ideas for turning small actions into lasting habits.", prompt: "Which tiny change would make a real difference?", tag: "From reading to action" },
    ],
    planKicker: "A sample launch month",
    planTitle: "Four weeks. One shared story.",
    planBody: "A flexible starting rhythm for the first cycle. The final title, reading portions, and meeting dates can be confirmed with members before launch.",
    weeks: [
      { week: "WEEK 01", title: "Start together", body: "Welcome session, member book poll, reading challenge kickoff, and the first pages." },
      { week: "WEEK 02", title: "Notice & discuss", body: "Share a favourite quote, then meet online for the first guided conversation." },
      { week: "WEEK 03", title: "From pages to practice", body: "Connect a book idea to real life and bring one question to the weekly circle." },
      { week: "WEEK 04", title: "Close the chapter", body: "Final meetup, member reviews, Reader of the Month, and a vote for next month." },
    ],
    activitiesKicker: "Little rituals. Big ideas.",
    activitiesTitle: "More ways to make the pages yours.",
    activities: [
      { title: "Book of the Month", body: "One shared read, chosen with care and a plan that keeps it doable." },
      { title: "Quote of the Week", body: "A line that stayed with you—and the reason it mattered." },
      { title: "Reader of the Month", body: "Celebrate curiosity, consistency, and generous participation." },
      { title: "Meet the Author", body: "Future online conversations with writers and subject experts." },
      { title: "Monthly Reading Challenge", body: "A gentle nudge to make reading part of your everyday." },
      { title: "NEX Book Review", body: "Member-led reviews that make the next reader curious." },
      { title: "From Pages to Practice", body: "Turn one useful idea from the book into a real-life experiment." },
    ],
    peopleKicker: "There’s more than one way to belong",
    peopleTitle: "A community built by its readers.",
    groups: [
      { title: "Management Team", body: "The people who shape the rhythm, care for the community, and make each month happen." },
      { title: "Active Members", body: "Readers who join the plan, share thoughts, and help the conversation grow." },
      { title: "Guest Speakers", body: "Authors and specialists invited to bring a fresh perspective to future sessions." },
      { title: "Book Reviewers", body: "Curious readers who turn their reading into clear, useful recommendations." },
    ],
    rolesKicker: "The people behind every good conversation",
    rolesTitle: "A team with room for your strengths.",
    roles: [
      { title: "Club Leader", body: "Set the direction, support the team, and represent the club." },
      { title: "Vice Leader", body: "Keep operations moving and step in where the team needs support." },
      { title: "Reading Coordinator", body: "Shape the monthly book choice and a practical reading plan." },
      { title: "Discussion Moderator", body: "Guide welcoming, thoughtful weekly conversations." },
      { title: "Community Manager", body: "Welcome members and keep the WhatsApp community active." },
      { title: "Content Creator", body: "Turn book ideas and club moments into engaging content." },
      { title: "Graphic Designer", body: "Give the club a clear, consistent visual voice." },
      { title: "PR Coordinator", body: "Build relationships, reach guest speakers, and share club news." },
      { title: "Event Organizer", body: "Plan the online meetups and make every session run smoothly." },
    ],
    digitalKicker: "Our reading room is online",
    digitalTitle: "Simple tools. One shared space.",
    digitalBody: "Everything stays easy to find, easy to join, and built around the conversation.",
    tools: [
      { title: "WhatsApp Community", body: "Everyday connection and reading conversations." },
      { title: "Google Meet", body: "Our online book circles and special sessions." },
      { title: "Google Forms", body: "A simple home for membership applications." },
      { title: "Google Sheets", body: "Organised member and reading-cycle tracking." },
      { title: "Google Drive", body: "A shared shelf for club resources and files." },
    ],
    recognitionKicker: "Good readers lift the room",
    recognitionTitle: "Effort deserves to be seen.",
    recognitionBody: "We’ll celebrate members who show up, share generously, and keep their reading journey moving—with participation and appreciation certificates. The management team will also be recognised for the work they complete and the care they bring to the club.",
    badge1: "Member participation", badge2: "Management team recognition",
    joinKicker: "Your next chapter starts with NEX",
    joinTitle: "There’s a seat in the circle for you.",
    joinBody: "First-time reader or longtime book lover—come read, think, and grow with us. Choose the Google Form to register, or join the community spaces.",
    nativeRegister: "Register on this website",
    formRegister: "Register through Google Forms",
    facebookGroup: "Facebook group",
    whatsappCommunity: "WhatsApp community",
    forumLink: "Member forum",
    joinNote: "Website registration is being prepared; the Google Form is available now.",
    supportLabel: "WhatsApp technical support",
    backTop: "Back to top",
    footerLine: "A youth reading community by NEX Egypt.",
    footerNote: "Read More. Think Deeper. Grow Together.",
    bookCircle: "A MONTHLY BOOK CIRCLE",
  },
  ar: {
    langName: "English",
    topLine: "مجتمع للقراء الفضوليين · NEX EGYPT",
    nav: ["عن النادي", "نظامنا", "الشهر الأول", "مجتمعنا", "الأنشطة"],
    join: "انضم للنادي",
    eyebrow: "من NEX EGYPT · مجتمع قرائي أونلاين",
    heroLines: ["اقرأ أكتر.", "فكّر أعمق.", "كبر معانا."],
    heroBody: "مساحة ترحّب بكل شاب وشابة لتحويل كتاب واحد كل شهر إلى أسئلة أذكى، وحوارات لها معنى، وأفكار نأخذها معنا في حياتنا اليومية.",
    heroPrimary: "ابدأ فصلَك الجاي",
    heroSecondary: "اكتشف النادي",
    heroFoot: "مش لازم تكون قارئ محترف—ابدأ من صفحة.",
    heroImageAlt: "كتاب مفتوح وقوس بلون الليلك في لوحة أدبية دافئة",
    facts: [
      { big: "01", small: "كتاب مشترك كل شهر" },
      { big: "01", small: "مناقشة كل أسبوع" },
      { big: "100٪", small: "أونلاين ومفتوح للجميع" },
    ],
    aboutKicker: "نادي مش قائمة مهام",
    aboutTitle: "شوية قراءة ممكن يفتحوا عالم أكبر.",
    aboutBody: "New Book Club بيجمع الشباب حوالين الكتب—مش علشان نخلص صفحات بسرعة، لكن علشان نلاحظ ونسأل ونشارك ونتطور. سواء بتقرأ كل يوم أو لسه هتختار أول كتاب، مكانك معانا.",
    values: [
      { title: "ابني عادة قراءة", body: "صفحات بسيطة بانتظام. وإيقاع مشترك يسهّل إنك تكمل." },
      { title: "فكّر أبعد من الصفحة", body: "اكتشف أفكار جديدة، راجع افتراضاتك، ودرّب تفكيرك النقدي معانا." },
      { title: "كل صوت له مكان", body: "اسمع باهتمام، عبّر عن رأيك، واتعلم من وجهات نظر مختلفة." },
    ],
    cadenceKicker: "كتاب واحد. شهر كامل من الحماس.",
    cadenceTitle: "نظام تقدر تلتزم بيه فعلًا.",
    cadenceBody: "النادي أونلاين بالكامل، فتقدر تنضم من أي مكان. خطة قراءة واضحة تخلي كل أسبوع ممكن، والحوار يخليه مميز.",
    steps: [
      { no: "01", title: "نختار الكتاب", body: "عنوان جديد كل شهر، نختاره مع المجتمع وبإيقاع قراءة مناسب." },
      { no: "02", title: "نقرأ على خطوات", body: "خطة أسبوعية بسيطة، واقتباسات وأفكار تساعد الصفحات تمشي." },
      { no: "03", title: "نتقابل ونتناقش", body: "حوارات أونلاين كل أسبوع—الفضول أهم من امتلاك الإجابة الصح." },
      { no: "04", title: "نأخذ الفكرة معانا", body: "نختم الشهر بمراجعة وتأمل وفكرة نجربها خارج الكتاب." },
    ],
    bookKicker: "الفصل الأول يبدأ باختيار",
    bookTitle: "ترشيحات لأول كتاب.",
    bookIntro: "دي قائمة بداية مش قرار نهائي. الأعضاء يقدروا يشاركوا في اختيار كتاب الشهر الأول. ترشيحنا كبداية ودودة هو الأمير الصغير: قصير، مناسب لكل المستويات، ومليان أسئلة للنقاش.",
    shortlistLabel: "قائمة ترشيحات الأعضاء · الدورة الأولى",
    shortlist: [
      { title: "The Little Prince", arabic: "الأمير الصغير", author: "أنطوان دو سانت إكزوبيري", note: "بداية قصيرة وخيالية تناسب القرّاء على اختلاف خبرتهم.", prompt: "إيه اللي ممكن نفقده لما نكبر؟", tag: "ترشيح البداية" },
      { title: "The Alchemist", arabic: "الخيميائي", author: "باولو كويلو", note: "رحلة سهلة القراءة عن الهدف والشجاعة والاختيار.", prompt: "إزاي نعرف إن الهدف يستاهل نسعى له؟", tag: "رحلة من الأفكار" },
      { title: "Atomic Habits", arabic: "العادات الذرية", author: "جيمس كلير", note: "أفكار عملية لتحويل خطوات صغيرة إلى عادات مستمرة.", prompt: "إيه تغيير بسيط ممكن يفرق فعلًا؟", tag: "من القراءة للتطبيق" },
    ],
    planKicker: "تصور مقترح لشهر الإطلاق",
    planTitle: "أربع أسابيع. حكاية بنشاركها.",
    planBody: "إيقاع مبدئي مرن للدورة الأولى. نقدر نثبت الكتاب النهائي، والقراءة الأسبوعية، ومواعيد اللقاءات مع الأعضاء قبل الانطلاق.",
    weeks: [
      { week: "الأسبوع 01", title: "نبدأ سوا", body: "لقاء ترحيبي، تصويت الأعضاء على الكتاب، بداية تحدي القراءة وأول الصفحات." },
      { week: "الأسبوع 02", title: "نلاحظ ونتناقش", body: "شارك اقتباسك المفضل، وبعده أول لقاء أونلاين للنقاش الموجّه." },
      { week: "الأسبوع 03", title: "من الصفحات للتطبيق", body: "اربط فكرة من الكتاب بالحياة اليومية، وجهّز سؤال لدائرتنا الأسبوعية." },
      { week: "الأسبوع 04", title: "نختم الفصل", body: "اللقاء الختامي، مراجعات الأعضاء، قارئ الشهر، والتصويت على كتاب الشهر الجاي." },
    ],
    activitiesKicker: "عادات صغيرة. أفكار كبيرة.",
    activitiesTitle: "طرق أكتر تخلي الصفحات بتاعتك.",
    activities: [
      { title: "كتاب الشهر", body: "قراءة مشتركة واحدة، باختيار مدروس وخطة سهلة الالتزام." },
      { title: "اقتباس الأسبوع", body: "جملة فضلت معاك—واحكيلنا ليه لمستك." },
      { title: "قارئ الشهر", body: "نحتفل بالفضول والاستمرارية والمشاركة بروح حلوة." },
      { title: "قابل الكاتب", body: "لقاءات أونلاين مستقبلية مع كتّاب ومتخصصين." },
      { title: "تحدي القراءة الشهري", body: "دفعة لطيفة تخلي القراءة جزء من يومك." },
      { title: "مراجعة كتاب من NEX", body: "مراجعات من الأعضاء تشوّق القارئ اللي بعده." },
      { title: "من الصفحات للتطبيق", body: "حوّل فكرة مفيدة من الكتاب لتجربة في حياتك اليومية." },
    ],
    peopleKicker: "كل شخص له طريقة ينتمي بيها",
    peopleTitle: "مجتمع بيبنيه القرّاء.",
    groups: [
      { title: "فريق الإدارة", body: "الناس اللي بيشكلوا إيقاع النادي، يهتموا بالمجتمع، ويخلّوا كل شهر يحصل." },
      { title: "الأعضاء النشطون", body: "قرّاء يشاركوا في الخطة والأفكار ويساعدوا الحوار يكبر." },
      { title: "ضيوف ومتحدثون", body: "كتّاب ومتخصصون ندعوهم علشان يضيفوا وجهة نظر جديدة للقاءات القادمة." },
      { title: "مراجعو الكتب", body: "قرّاء فضوليّون يحولوا قراءتهم لترشيحات واضحة ومفيدة." },
    ],
    rolesKicker: "الناس ورا كل حوار حلو",
    rolesTitle: "فريق فيه مساحة لمهاراتك.",
    roles: [
      { title: "قائد النادي", body: "يحدد الاتجاه، يدعم الفريق، ويمثل النادي." },
      { title: "نائب القائد", body: "يساعد في تنظيم الشغل ويتدخل وقت ما الفريق يحتاج دعم." },
      { title: "منسق القراءة", body: "يجهز اختيار كتاب الشهر وخطة قراءة عملية." },
      { title: "منسق المناقشات", body: "يدير حوارات أسبوعية مرحّبة وثرية." },
      { title: "مدير المجتمع", body: "يرحب بالأعضاء ويحافظ على نشاط مجتمع واتساب." },
      { title: "صانع المحتوى", body: "يحوّل أفكار الكتب ولحظات النادي لمحتوى جذاب." },
      { title: "مصمم جرافيك", body: "يبني للنادي أسلوب بصري واضح ومتناسق." },
      { title: "منسق العلاقات العامة", body: "يبني علاقات، يتواصل مع الضيوف، وينشر أخبار النادي." },
      { title: "منظم الفعاليات", body: "يخطط للقاءات أونلاين ويضمن إن كل جلسة تمشي بسلاسة." },
    ],
    digitalKicker: "غرفة القراءة بتاعتنا أونلاين",
    digitalTitle: "أدوات بسيطة. مساحة واحدة.",
    digitalBody: "كل حاجة سهلة الوصول، سهلة المشاركة، ومبنية حوالين الحوار.",
    tools: [
      { title: "مجتمع WhatsApp", body: "للتواصل اليومي ومناقشات القراءة." },
      { title: "Google Meet", body: "لدوائر القراءة واللقاءات الخاصة." },
      { title: "Google Forms", body: "لاستقبال طلبات العضوية بسهولة." },
      { title: "Google Sheets", body: "لتنظيم بيانات الأعضاء ومتابعة الدورات." },
      { title: "Google Drive", body: "مكتبة مشتركة لمصادر النادي وملفاته." },
    ],
    recognitionKicker: "القارئ الجيد يضيف للي حواليه",
    recognitionTitle: "المجهود يستحق التقدير.",
    recognitionBody: "هنحتفل بالأعضاء اللي بيشاركوا ويدعموا غيرهم ويحافظوا على رحلة القراءة—بشهادات مشاركة وتقدير. وفريق الإدارة كمان هيتم تقديره حسب المهام اللي نفذها والمجهود اللي قدمه للنادي.",
    badge1: "شهادات مشاركة للأعضاء", badge2: "تقدير خاص لفريق الإدارة",
    joinKicker: "فصلك الجاي يبدأ مع NEX",
    joinTitle: "في مكان ليك وسط الدائرة.",
    joinBody: "سواء دي أول مرة تقرأ أو بتحب الكتب من زمان—تعالى نقرأ ونفكر ونتطور سوا. اختار التسجيل من Google Forms أو انضم لمساحات المجتمع.",
    nativeRegister: "التسجيل من داخل الموقع",
    formRegister: "التسجيل عبر Google Forms",
    facebookGroup: "جروب فيسبوك",
    whatsappCommunity: "كوميونيتي واتساب",
    forumLink: "منتدى الأعضاء",
    joinNote: "التسجيل من داخل الموقع قيد التجهيز؛ نموذج Google متاح الآن.",
    supportLabel: "الدعم الفني عبر واتساب",
    backTop: "ارجع لفوق",
    footerLine: "مجتمع قرائي شبابي من NEX Egypt.",
    footerNote: "اقرأ أكتر. فكّر أعمق. كبر معانا.",
    bookCircle: "دائرة قراءة شهرية",
  },
} as const;

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="15" fill="currentColor" />
        <path d="M10 14.5c4.6-.7 8.7.3 12 3.1v15c-3.3-2.6-7.4-3.6-12-2.9v-15.2Z" fill="#fff" fillOpacity=".94" />
        <path d="M34 14.5c-4.6-.7-8.7.3-12 3.1v15c3.3-2.6 7.4-3.6 12-2.9v-15.2Z" fill="#E9DDFB" />
        <path d="M22 17.7v14.9" stroke="#6F3CC3" strokeWidth="1.5" />
        <path d="m14.5 20 4.2.5M14.5 23.4l4.2.6M29.5 20l-4.2.5M29.5 23.4l-4.2.6" stroke="#9872D1" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function SectionHeading({ kicker, title, body, align = "start" }: { kicker: string; title: string; body?: string; align?: "start" | "center" }) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading-center" : ""}`}>
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {body && <p className="section-intro">{body}</p>}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Language>("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const savedContent = trpc.content.publicValues.useQuery();
  let cms: Record<string, any> = {};
  try { cms = JSON.parse(savedContent.data?.homepage ?? "{}"); } catch { cms = {}; }
  const base = content[lang];
  const t = { ...base,
    heroBody: cms[lang === "ar" ? "heroBodyAr" : "heroBodyEn"] || base.heroBody,
    joinBody: cms[lang === "ar" ? "joinBodyAr" : "joinBodyEn"] || base.joinBody,
  };
  const shortlist = Array.isArray(cms.books) && cms.books.length ? cms.books : t.shortlist;
  const googleLink = cms.googleFormLink || "https://docs.google.com/forms/d/e/1FAIpQLSczuUMQ77veGOb9-3xt29JE0HMOHChS94WlzjNE78X93qTnSw/viewform?usp=preview";
  const facebookLink = cms.facebookLink || "https://www.facebook.com/share/g/1LBWueFC1D/";
  const whatsappLink = cms.whatsappLink || "https://chat.whatsapp.com/EoVWRzUolRrCLqIbKz3B48";
  const supportLink = cms.supportLink || "https://wa.me/201099020981";
  const isArabic = lang === "ar";
  const DirectionArrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang, isArabic]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${isArabic ? "is-arabic" : "is-english"}`} dir={isArabic ? "rtl" : "ltr"}>
      <div className="topline">
        <span className="topline-dot" />
        <span>{t.topLine}</span>
        <span className="topline-right">{t.bookCircle}</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="New Book Club home" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-text"><strong>NEW</strong><span>BOOK CLUB</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}>
          {t.nav.map((item, index) => {
            const ids = ["about", "rhythm", "first-month", "community", "activities"];
            return <a href={`#${ids[index]}`} key={item} onClick={closeMenu}>{item}</a>;
          })}
        </nav>
        <div className="header-actions">
          <button className="language-toggle" type="button" onClick={() => { setLang(isArabic ? "en" : "ar"); closeMenu(); }} aria-label={isArabic ? "Switch language to English" : "غيّر اللغة إلى العربية"}>
            <Globe2 size={16} strokeWidth={1.8} /><span>{t.langName}</span>
          </button>
          <a className="button button-small button-dark header-join" href="#join">{t.join}<DirectionArrow size={15} /></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? (isArabic ? "إغلاق القائمة" : "Close menu") : (isArabic ? "فتح القائمة" : "Open menu")}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-mark">✳</span>{t.eyebrow}</div>
            <h1>{t.heroLines.map((line, i) => <span key={line} className={i === 1 ? "accent-line" : ""}>{line}</span>)}</h1>
            <p className="hero-body">{t.heroBody}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#join">{t.heroPrimary}<DirectionArrow size={17} /></a>
              <a className="text-link" href="#about">{t.heroSecondary}<span aria-hidden="true">{isArabic ? "←" : "→"}</span></a>
            </div>
            <p className="hero-foot"><span className="tiny-star">✦</span>{t.heroFoot}</p>
          </div>
          <div className="hero-visual" aria-label={t.heroImageAlt}>
            <div className="hero-visual-wash" />
            <img src="/manus-storage/public/async-images/PycyoeR2poW6LHFk0Xb5Sg/image-1.webp" alt={t.heroImageAlt} />
            <div className="image-stamp"><span className="stamp-small">NEX EGYPT</span><span>BOOK<br />CLUB</span><span className="stamp-asterisk">✳</span></div>
            <div className="floating-note"><Quote size={17} /><span>{isArabic ? "كل كتاب يفتح باب." : "Every book opens a door."}</span></div>
            <div className="hero-visual-caption"><span>01 / 04</span><span>{isArabic ? "فصل جديد كل شهر" : "A new chapter, every month"}</span></div>
          </div>
          <div className="hero-vertical-word" aria-hidden="true">READ · THINK · GROW ·</div>
        </section>

        <section className="fact-strip section-wrap" aria-label={isArabic ? "نظام النادي" : "Club at a glance"}>
          {t.facts.map((fact, index) => <div className="fact" key={fact.small}><span className="fact-number">{fact.big}</span><span className="fact-label">{fact.small}</span>{index < t.facts.length - 1 && <span className="fact-separator" />}</div>)}
        </section>

        <section id="about" className="about-section section-wrap section-pad">
          <div className="about-aside"><span className="section-index">01</span><span className="aside-line" /><span className="aside-label">{isArabic ? "عن النادي" : "THE CLUB"}</span></div>
          <div className="about-main">
            <SectionHeading kicker={t.aboutKicker} title={t.aboutTitle} />
            <p className="about-body">{t.aboutBody}</p>
            <div className="value-grid">
              {t.values.map((item, i) => {
                const ValueIcon = [BookOpenCheck, Lightbulb, MessageCircle][i];
                return <article className="value-card" key={item.title}><span className="icon-orb"><ValueIcon size={19} strokeWidth={1.7} /></span><h3>{item.title}</h3><p>{item.body}</p><span className="value-counter">0{i + 1}</span></article>;
              })}
            </div>
          </div>
        </section>

        <section id="rhythm" className="rhythm-section section-pad">
          <div className="section-wrap">
            <div className="rhythm-top">
              <SectionHeading kicker={t.cadenceKicker} title={t.cadenceTitle} body={t.cadenceBody} />
              <div className="reading-orbit" aria-hidden="true"><div className="orbit-ring orbit-ring-outer" /><div className="orbit-ring orbit-ring-inner" /><div className="orbit-book"><BookOpen size={32} strokeWidth={1.4} /></div><span className="orbit-chip orbit-chip-top">01 · READ</span><span className="orbit-chip orbit-chip-bottom">04 · GROW</span><span className="orbit-dot" /></div>
            </div>
            <div className="steps-grid">
              {t.steps.map((step, i) => <article className="step-card" key={step.no}><div className="step-top"><span className="step-no">{step.no}</span>{i < t.steps.length - 1 && <span className="step-rule" />}</div><h3>{step.title}</h3><p>{step.body}</p><span className="step-marker">{isArabic ? "خطوة" : "STEP"} {step.no}</span></article>)}
            </div>
          </div>
        </section>

        <section id="first-month" className="books-section section-wrap section-pad">
          <div className="book-head">
            <SectionHeading kicker={t.bookKicker} title={t.bookTitle} body={t.bookIntro} />
            <span className="shortlist-stamp"><BookMarked size={15} />{t.shortlistLabel}</span>
          </div>
          <div className="book-grid">
            {shortlist.map((book: any, i: number) => <article className={`book-card book-card-${i + 1}`} key={book.title}>
              <div className="book-card-top"><span className="book-index">0{i + 1}</span><span className="book-tag">{book.tag}</span></div>
              <div className="book-cover" aria-hidden="true"><div className="cover-spine" /><span className="cover-orbit cover-orbit-one" /><span className="cover-orbit cover-orbit-two" /><span className="cover-title">{book.arabic}</span><span className="cover-mark">✳</span></div>
              <div className="book-card-copy"><p className="book-author">{book.author}</p><h3>{book.title}</h3><p className="book-arabic-title">{book.arabic}</p><p className="book-note">{book.note}</p><div className="discussion-prompt"><Quote size={15} /><span>{book.prompt}</span></div></div>
            </article>)}
          </div>
          <p className="book-disclaimer"><Sparkles size={15} />{isArabic ? "اختيار الكتاب النهائي هيكون بالتشاور مع الأعضاء." : "The final title will be chosen together with members."}</p>
        </section>

        <section className="month-section section-pad">
          <div className="section-wrap month-layout">
            <div className="month-intro"><span className="month-number">01<span>/04</span></span><SectionHeading kicker={t.planKicker} title={t.planTitle} body={t.planBody} /><div className="month-note"><CalendarDays size={18} /><span>{isArabic ? "مواعيد الجلسات والقراءة تتحدد قبل الإطلاق." : "Session dates and reading portions are set before launch."}</span></div></div>
            <div className="week-list">
              {t.weeks.map((week, i) => <article className={`week-row ${i === 0 ? "week-row-active" : ""}`} key={week.week}><span className="week-count">{week.week}</span><div className="week-copy"><h3>{week.title}</h3><p>{week.body}</p></div><span className="week-icon">{i === 0 ? <Sparkles size={17} /> : <Check size={17} />}</span></article>)}
            </div>
          </div>
        </section>

        <section id="activities" className="activities-section section-wrap section-pad">
          <SectionHeading kicker={t.activitiesKicker} title={t.activitiesTitle} align="center" />
          <div className="activities-grid">
            {t.activities.map((activity, i) => { const ActivityIcon = icons[i]; return <article className={`activity-card ${i === 0 ? "activity-featured" : ""}`} key={activity.title}><span className="activity-icon"><ActivityIcon size={20} strokeWidth={1.7} /></span><span className="activity-number">0{i + 1}</span><h3>{activity.title}</h3><p>{activity.body}</p><span className="activity-arrow" aria-hidden="true">{isArabic ? "↙" : "↗"}</span></article>; })}
          </div>
        </section>

        <section id="community" className="community-section section-pad">
          <div className="section-wrap">
            <SectionHeading kicker={t.peopleKicker} title={t.peopleTitle} body={isArabic ? "مش لازم تكون عندك خبرة سابقة في القراءة. تقدر تشارك كعضو أو تساعد في بناء التجربة." : "You don’t need previous reading experience. Join as a member or help shape the experience."} />
            <div className="groups-grid">
              {t.groups.map((group, i) => { const GroupIcon = groupIcons[i]; return <article className="group-card" key={group.title}><div className="group-icon"><GroupIcon size={19} /></div><span className="group-count">0{i + 1}</span><h3>{group.title}</h3><p>{group.body}</p></article>; })}
            </div>
          </div>
        </section>

        <section className="roles-section section-wrap section-pad">
          <div className="roles-heading"><SectionHeading kicker={t.rolesKicker} title={t.rolesTitle} body={isArabic ? "أدوار متنوعة—من تنظيم القراءة والحوارات لصناعة المحتوى والفعاليات." : "Different strengths make the club work—from reading and discussion to content and events."} /><a className="roles-link" href="#join">{t.join}<span>{isArabic ? "←" : "→"}</span></a></div>
          <div className="roles-grid">
            {t.roles.map((role, i) => { const RoleIcon = roleIcons[i]; return <article className="role-row" key={role.title}><span className="role-icon"><RoleIcon size={17} strokeWidth={1.7} /></span><span className="role-no">0{i + 1}</span><div className="role-text"><h3>{role.title}</h3><p>{role.body}</p></div><span className="role-chevron">{isArabic ? "↙" : "↗"}</span></article>; })}
          </div>
        </section>

        <section className="digital-section section-pad">
          <div className="section-wrap digital-layout">
            <div className="digital-copy"><SectionHeading kicker={t.digitalKicker} title={t.digitalTitle} body={t.digitalBody} /><span className="digital-orbit" aria-hidden="true"><Globe2 size={29} strokeWidth={1.35} /><span /><span /></span></div>
            <div className="tools-list">
              {t.tools.map((tool, i) => { const ToolIcon = toolIcons[i]; return <article className="tool-row" key={tool.title}><span className="tool-icon"><ToolIcon size={17} strokeWidth={1.8} /></span><div><h3>{tool.title}</h3><p>{tool.body}</p></div><Check size={16} className="tool-check" /></article>; })}
            </div>
          </div>
        </section>

        <section className="recognition-section section-wrap section-pad">
          <div className="recognition-art" aria-hidden="true"><div className="award-disc"><Award size={57} strokeWidth={1.25} /><span>✳</span></div><span className="award-spark award-spark-a">✦</span><span className="award-spark award-spark-b">✳</span><span className="award-caption">NEX · READER</span></div>
          <div className="recognition-copy"><SectionHeading kicker={t.recognitionKicker} title={t.recognitionTitle} body={t.recognitionBody} /><div className="recognition-badges"><span><Check size={15} />{t.badge1}</span><span><Check size={15} />{t.badge2}</span></div></div>
        </section>

        <section id="join" className="join-section section-wrap">
          <div className="join-pattern" aria-hidden="true"><span>READ</span><span>THINK</span><span>GROW</span><span>READ</span><span>THINK</span><span>GROW</span></div>
          <div className="join-content">
            <p className="join-kicker"><span>✳</span>{t.joinKicker}</p>
            <h2>{t.joinTitle}</h2>
            <p className="join-body">{t.joinBody}</p>
            <div className="join-actions">
              <a className="join-link join-link-primary" href="/register"><NotebookPen size={16} />{t.nativeRegister}<ArrowUpRight size={14} /></a>
              <a className="join-link join-link-primary" href={googleLink} target="_blank" rel="noopener noreferrer"><NotebookPen size={16} />{t.formRegister}<ArrowUpRight size={14} /></a>
              <a className="join-link" href={facebookLink} target="_blank" rel="noopener noreferrer"><Users size={16} />{t.facebookGroup}<ArrowUpRight size={14} /></a>
              <a className="join-link" href={whatsappLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />{t.whatsappCommunity}<ArrowUpRight size={14} /></a>
              <a className="join-link" href="/forum"><MessageCircle size={16} />{t.forumLink}<ArrowUpRight size={14} /></a>
            </div>
            <p className="join-note">{isArabic ? "يمكنك التسجيل هنا أو عبر Google Forms بشكل منفصل." : "Register here or use the separate Google Forms option."}</p>
          </div>
          <div className="join-corner-mark"><BrandMark /><span>NEX<br />READERS<br />CLUB</span></div>
        </section>
      </main>

      <a className="support-fab" href={supportLink} target="_blank" rel="noopener noreferrer" aria-label={t.supportLabel} title={t.supportLabel}>
        <MessageCircle size={23} strokeWidth={2} />
        <span className="support-tooltip">{t.supportLabel}</span>
      </a>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#top"><BrandMark /><span className="brand-text"><strong>NEW</strong><span>BOOK CLUB</span></span></a>
        <div className="footer-center"><p>{t.footerLine}</p><strong>{t.footerNote}</strong></div>
        <a className="back-top" href="#top">{t.backTop}<ArrowUpLeft size={16} className={isArabic ? "" : "flip-arrow"} /></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NEX Egypt · New Book Club</span><span>{isArabic ? "فصل جديد، كل يوم." : "A new chapter, every day."}</span></div>
        <a className="footer-admin-link" href="/admin">{isArabic ? "إدارة الموقع" : "Site admin"}</a>
      </footer>
    </div>
  );
}

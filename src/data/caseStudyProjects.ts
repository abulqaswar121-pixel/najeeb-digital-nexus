import { CLIENT_BRANDS } from "./clientBrands";
import hague_exportCover from "@/assets/case-studies/hague-export-site.jpg.asset.json";
import hague_corporationCover from "@/assets/case-studies/hague-corporation-site.jpg.asset.json";
import schoolosCover from "@/assets/case-studies/schoolos-site.jpg.asset.json";
import shoposCover from "@/assets/case-studies/shopos-site.jpg.asset.json";
import farmfundCover from "@/assets/case-studies/farmfund-site.jpg.asset.json";
import suregradeCover from "@/assets/case-studies/suregrade-site.jpg.asset.json";
import fmieCover from "@/assets/case-studies/fmie-site.jpg.asset.json";
import academyCover from "@/assets/case-studies/academy-site.jpg.asset.json";

const brandAsset = (name: string) =>
  CLIENT_BRANDS.find((brand) => brand.name === name)?.logo.url ?? "/images/ndh-logo-mark.png";

type Project = {
  id: string;
  name: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  tech: string[];
  url?: string;
  image: string;
  logo: string;
  match?: RegExp;
};

export const CASE_STUDY_PROJECTS: Project[] = [
  {
    id: "hague-export",
    name: "Hague Export",
    category: "B2B Agro-Export",
    summary:
      "Verified B2B agro-export marketplace with supplier verification and a structured RFQ system.",
    challenge:
      "International buyers need confidence in supplier identity, product quality, and export readiness before committing to a trade inquiry.",
    solution:
      "NDH built a verified marketplace with supplier profiles, tiered verification, commodity discovery, and a structured request-for-quotation workflow.",
    tech: ["B2B Marketplace", "Supplier Verification", "RFQ Workflow"],
    url: "https://export.hagueco.com",
    image: hague_exportCover.url,
    logo: brandAsset("Hague Export"),
    match: /Hague Export/i,
  },
  {
    id: "hague-corporation",
    name: "Hague Corporation",
    category: "Corporate & Trade",
    summary: "Corporate platform connecting trade, logistics, and business operations.",
    challenge:
      "A global holding company needed a clear digital home for its connected trade and logistics activities.",
    solution:
      "NDH shaped and delivered a responsive corporate platform that presents the company's business areas and provides a direct path for partners to connect.",
    tech: ["Corporate Platform", "Responsive Web", "Business Operations"],
    url: "https://hagueco.com",
    image: hague_corporationCover.url,
    logo: brandAsset("Hague Corporation"),
  },
  {
    id: "schoolos",
    name: "NDH SchoolOS",
    category: "School Management",
    summary:
      "School administrative software for report sheets, teacher payroll, and fee reconciliation.",
    challenge:
      "Schools often manage grading, staff payments, and fee records across disconnected tools and manual spreadsheets.",
    solution:
      "NDH brought these administrative workflows into one connected school operating system, using shared records to simplify reporting and reconciliation.",
    tech: ["School Administration", "Report Generation", "Payroll", "Fee Reconciliation"],
    url: "https://schoolos.ndhnet.com",
    image: schoolosCover.url,
    logo: brandAsset("NDH SchoolOS"),
    match: /SchoolOS|SchoolDesk/i,
  },
  {
    id: "shopos",
    name: "NDH ShopOS",
    category: "Commerce",
    summary: "Multi-vendor commerce operating system with vendor dashboards and WhatsApp checkout.",
    challenge:
      "Merchants need a practical way to manage multiple vendors, product listings, and customer inquiries without losing the personal touch of WhatsApp.",
    solution:
      "NDH created a cloud retail system with vendor management tools and a WhatsApp-enabled buying journey for everyday commerce.",
    tech: ["Multi-vendor Commerce", "Vendor Dashboards", "WhatsApp Checkout"],
    url: "https://shopos.ndhnet.com",
    image: shoposCover.url,
    logo: brandAsset("NDH ShopOS"),
  },
  {
    id: "farmfund",
    name: "NDH FarmFund",
    category: "Agriculture & Investment",
    summary: "Cooperative agricultural ledger and member equity investment tracker.",
    challenge:
      "Agricultural cooperatives need a transparent way to follow contributions, operating expenses, farm cycles, and member equity.",
    solution:
      "NDH built role-based ledger views to track contributions and farm operations while making member equity information easier to follow.",
    tech: ["Agricultural Ledger", "Role-Based Access", "Cooperative Equity"],
    url: "https://farmfund.ndhnet.com",
    image: farmfundCover.url,
    logo: brandAsset("NDH FarmFund"),
    match: /FarmFund|Apex Agri/i,
  },
  {
    id: "suregrade",
    name: "SureGrade",
    category: "Academic Consultancy",
    summary: "Academic consultancy and student advisory platform with instant WhatsApp intake.",
    challenge:
      "Students need an accessible way to ask questions and connect with academic and admissions guidance.",
    solution:
      "NDH designed a focused advisory platform with a low-friction intake path that moves student inquiries directly into WhatsApp.",
    tech: ["Student Advisory", "Consultancy Intake", "WhatsApp"],
    url: "https://suregrade.name.ng",
    image: suregradeCover.url,
    logo: brandAsset("SureGrade"),
  },
  {
    id: "fmie",
    name: "FMIE",
    category: "Business & Media",
    summary: "Business, enterprise insights, and media platform.",
    challenge:
      "FMIE needed a digital platform to bring its business information, enterprise insights, and media presence together.",
    solution:
      "NDH delivered a responsive content platform organized to present the business and its media and insights clearly.",
    tech: ["Business Platform", "Enterprise Insights", "Digital Media"],
    url: "https://fmie.uk",
    image: fmieCover.url,
    logo: brandAsset("FMIE"),
  },
  {
    id: "miftah",
    name: "Miftah al-Arabiyyah",
    category: "Arabic Curriculum",
    summary: "An eight-book structured Arabic curriculum series written for Markazus-Salaf School.",
    challenge:
      "Learners needed a connected, age-appropriate Arabic curriculum with clear progression across school levels.",
    solution:
      "NDH wrote and structured an eight-book series, coordinating the curriculum from concept through production for Markazus-Salaf School.",
    tech: ["8-book Series", "Arabic Curriculum", "Educational Content"],
    image: "/case-studies/miftah-al-arabiyyah-custom.webp",
    logo: brandAsset("Miftah al-Arabiyyah"),
    match: /Miftah/i,
  },
  {
    id: "storyminta",
    name: "StoryMinta",
    category: "Digital Publishing",
    summary:
      "The Inheritance of Shadows digital novel engine, serial story bible, and custom cover art direction.",
    challenge:
      "A serial fiction project needed a coherent story bible and a digital reading experience built around its world and characters.",
    solution:
      "NDH developed the digital novel experience, organized its serial story bible, and directed original cover artwork.",
    tech: ["Digital Publishing", "Serial Story Bible", "Cover Art Direction"],
    url: "https://storyminta.com",
    image: "/case-studies/inheritance-of-shadows-custom.webp",
    logo: brandAsset("StoryMinta"),
    match: /Inheritance of Shadows|StoryMinta/i,
  },
  {
    id: "academy",
    name: "Najeeb Academy",
    category: "Learning Platform",
    summary:
      "AI skills learning platform with 60+ project-based courses and verified capstone certificates.",
    challenge:
      "Learners need practical, structured pathways that connect AI skills to projects and demonstrable outcomes.",
    solution:
      "NDH built a learning platform for project-based courses, structured progression, and verified capstone certificates.",
    tech: ["Learning Platform", "AI Skills", "Capstone Certificates"],
    url: "https://academy.ndhnet.com",
    image: academyCover.url,
    logo: brandAsset("NDH SchoolOS"),
  },
];

import hagueExportLogo from "@/assets/clients/hague-export.webp.asset.json";
import hagueLogo from "@/assets/clients/hague.jpeg.asset.json";
import ndhLogo from "@/assets/clients/ndh.webp.asset.json";
import shoposLogo from "@/assets/clients/shopos.png.asset.json";
import farmfundLogo from "@/assets/clients/farmfund.png.asset.json";
import fmieLogo from "@/assets/clients/fmie.png.asset.json";
import suregradeLogo from "@/assets/clients/suregrade.png.asset.json";

/** Live client platforms and their real brand marks, taken from each public site. */
export const CLIENT_BRANDS = [
  {
    name: "Hague Export",
    category: "B2B agro-export marketplace",
    description: "A verified marketplace connecting African exporters with global buyers.",
    tags: ["B2B trade", "Agro-export"],
    url: "https://export.hagueco.com",
    logo: hagueExportLogo,
  },
  {
    name: "Hague Corporation",
    category: "Corporate and trade group",
    description: "A corporate platform connecting Hague's trade, travel and business services.",
    tags: ["Corporate", "Trade"],
    url: "https://hagueco.com",
    logo: hagueLogo,
  },
  {
    name: "NDH SchoolOS",
    category: "Education software",
    description: "One school system for reports, staff payroll and fee collection.",
    tags: ["Education", "SaaS"],
    url: "https://schoolos.ndhnet.com",
    logo: ndhLogo,
  },
  {
    name: "NDH ShopOS",
    category: "Commerce software",
    description: "Online stores, orders and multi-currency selling from one merchant dashboard.",
    tags: ["Commerce", "Multi-currency"],
    url: "https://shopos.ndhnet.com",
    logo: shoposLogo,
  },
  {
    name: "NDH FarmFund",
    category: "Agriculture platform",
    description: "Clear farm project records, member contributions and harvest updates.",
    tags: ["Agriculture", "Member accounts"],
    url: "https://farmfund.ndhnet.com",
    logo: farmfundLogo,
  },
  {
    name: "FMIE",
    category: "Business and media platform",
    description: "A digital home for business ideas, insights and global opportunities.",
    tags: ["Business", "Media"],
    url: "https://fmie.lovable.app",
    logo: fmieLogo,
  },
  {
    name: "SureGrade",
    category: "Academic consultancy",
    description: "Academic and professional support with a simple WhatsApp enquiry flow.",
    tags: ["Consultancy", "Student intake"],
    url: "https://suregrade.name.ng",
    logo: suregradeLogo,
  },
] as const;

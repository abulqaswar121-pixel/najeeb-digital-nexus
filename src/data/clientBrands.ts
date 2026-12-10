import hagueExportLogo from "@/assets/clients/hague-export.webp.asset.json";
import hagueLogo from "@/assets/clients/hague.jpeg.asset.json";
import ndhLogo from "@/assets/clients/ndh.webp.asset.json";
import shoposLogo from "@/assets/clients/shopos.png.asset.json";
import farmfundLogo from "@/assets/clients/farmfund.png.asset.json";
import fmieLogo from "@/assets/clients/fmie.png.asset.json";
import suregradeLogo from "@/assets/clients/suregrade.png.asset.json";
import miftahSchoolLogo from "@/assets/clients/miftah-al-arabiyyah-school.jpg.asset.json";
import selarLogo from "@/assets/clients/ndh-store-selar.png.asset.json";
import storymintaLogo from "@/assets/clients/storyminta.png.asset.json";

/** Real client projects and their supplied or public brand marks. */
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
    url: "https://fmie.uk",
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
  {
    name: "Miftah al-Arabiyyah",
    category: "Arabic curriculum",
    description: "An Arabic book series created for Markazus-Salaf school.",
    tags: ["Education", "Books"],
    url: "https://agency.ndhnet.com/case-studies",
    logo: miftahSchoolLogo,
  },
  {
    name: "StoryMinta",
    category: "Stories and publishing",
    description: "A digital story series with a clear writing plan and matching episode covers.",
    tags: ["Stories", "Cover design"],
    url: "https://storyminta.com",
    logo: storymintaLogo,
  },
  {
    name: "NDH Store on Selar",
    category: "Digital products and services",
    description: "Our Selar store for digital resources and services.",
    tags: ["Digital products", "Services"],
    url: "https://selar.com/m/njbdigitalhub",
    logo: selarLogo,
  },
] as const;

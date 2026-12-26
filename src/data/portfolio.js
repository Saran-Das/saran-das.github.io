// ============================================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES IN THIS ONE FILE.
//  Edit text here and the whole site updates — you never need to touch the
//  section components unless you want to change the design.
//
//  Any link left as "" (empty) is hidden automatically on the site.
// ============================================================================

import {
    SiPython, SiApachespark, SiDatabricks, SiApacheairflow,
    SiPytorch, SiSalesforce, SiGit, SiDelta, SiApachekafka,
} from "react-icons/si"
import { VscAzure } from "react-icons/vsc"
import { TbChartBar, TbDatabase, TbSql, TbTimeline, TbBolt, TbFunction, TbTable, TbShieldLock, TbRefresh, TbStack2, TbArrowsShuffle, TbReportAnalytics, TbBuildingWarehouse, TbChecks, TbActivity, TbFileAnalytics, TbCloudDataConnection } from "react-icons/tb"
import { BsMicrosoft } from "react-icons/bs"

// ---------------------------------------------------------------------------
// 1. PERSONAL DETAILS
// ---------------------------------------------------------------------------
export const personal = {
    name: "Saran Das",
    shortName: "Saran",          // shown as the logo in the top-left
    initials: "SD",              // shown in the hero if no photo is set
    title: "Data Engineer & Power BI Developer",
    location: "Dublin, Ireland",
    email: "sarandas747@gmail.com",
    phone: "+353 89 946 4969",   // set to "" to hide your phone number
    // Put your photo in the /public folder (e.g. public/profile.jpg) and set "/profile.jpg"
    photo: "",
    // >>> Paste your real profile links here <<<
    linkedin: "",                // e.g. "https://www.linkedin.com/in/your-name/"
    github: "",                  // e.g. "https://github.com/your-username"
    availableForWork: true,
    summary:
        "Data Engineer and Data Analyst with 3 years of experience at Tata Consultancy Services, delivering enterprise data engineering and business intelligence solutions on Microsoft Azure and Microsoft Fabric. I build ETL/ELT pipelines with Azure Data Factory, Databricks and PySpark, and turn data into Power BI reporting that business users rely on.",
}

// Quick stats shown under the hero text (all from the CV)
export const stats = [
    { value: "3", label: "Years at TCS" },
    { value: "10+", label: "ETL/ELT pipelines" },
    { value: "15+", label: "Power BI dashboards" },
    { value: "6", label: "Microsoft certifications" },
]

// ---------------------------------------------------------------------------
// 2. SKILLS  — icon: any react-icons component, color: brand colour of icon
// ---------------------------------------------------------------------------
export const skills = [
    {
        category: "Data Engineering",
        technologies: [
            { name: "Azure", icon: VscAzure, color: "#0089D6" },
            { name: "Microsoft Fabric", icon: BsMicrosoft, color: "#2BB673" },
            { name: "Databricks", icon: SiDatabricks, color: "#FF3621" },
            { name: "Data Factory", icon: TbCloudDataConnection, color: "#0078D4" },
            { name: "PySpark", icon: SiApachespark, color: "#E25A1C" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "Event Hubs", icon: TbBolt, color: "#00A4EF" },
            { name: "Azure Functions", icon: TbFunction, color: "#F2C811" },
            { name: "SSIS", icon: TbArrowsShuffle, color: "#CC2927" },
        ],
    },
    {
        category: "Data Architecture",
        technologies: [
            { name: "Lakehouse", icon: TbStack2, color: "#22D3EE" },
            { name: "Delta Lake", icon: SiDelta, color: "#00ADD4" },
            { name: "OneLake", icon: TbDatabase, color: "#2BB673" },
            { name: "Data Warehousing", icon: TbBuildingWarehouse, color: "#A78BFA" },
            { name: "Data Modelling", icon: TbTable, color: "#F59E0B" },
            { name: "SQL / T-SQL", icon: TbSql, color: "#CC2927" },
            { name: "Streaming", icon: SiApachekafka, color: "#E5E7EB" },
            { name: "Orchestration", icon: SiApacheairflow, color: "#017CEE" },
            { name: "Data Quality", icon: TbChecks, color: "#34D399" },
        ],
    },
    {
        category: "Power BI & Analytics",
        technologies: [
            { name: "Power BI", icon: TbChartBar, color: "#F2C811" },
            { name: "DAX", icon: TbFunction, color: "#F2C811" },
            { name: "Power Query (M)", icon: TbFileAnalytics, color: "#F2C811" },
            { name: "Star Schema", icon: TbTimeline, color: "#38BDF8" },
            { name: "Row-Level Security", icon: TbShieldLock, color: "#F87171" },
            { name: "Incremental Refresh", icon: TbRefresh, color: "#34D399" },
            { name: "Performance Analyzer", icon: TbActivity, color: "#FB923C" },
            { name: "SSRS", icon: TbReportAnalytics, color: "#CC2927" },
            { name: "Git", icon: SiGit, color: "#F05032" },
        ],
    },
]

// ---------------------------------------------------------------------------
// 3. EXPERIENCE  (newest first)
// ---------------------------------------------------------------------------
export const experiences = [
    {
        title: "Data Engineer",
        company: "Tata Consultancy Services (TCS)",
        location: "India",
        period: "Feb 2023 - Dec 2024",
        description:
            "Designed, built and maintained 10+ ETL/ELT pipelines using Azure Data Factory, Azure Databricks, PySpark, SQL, Python and SSIS, integrating and transforming data across diverse source systems and cloud platforms.",
        achievements: [
            "Engineered metadata-driven PySpark streaming pipelines for real-time ingestion, improving reusability and reducing manual configuration",
            "Optimised SQL queries, stored procedures and ETL workflows, cutting query execution time by ~30%",
            "Integrated Azure Event Hubs for event-driven ingestion of streaming data for downstream analytics",
            "Monitored 5-10 production pipelines daily, investigating failures and data discrepancies and applying fixes",
            "Designed analytical data models (tables, relationships, keys, schemas) following data warehousing best practices",
        ],
        technologies: ["Azure Data Factory", "Azure Databricks", "PySpark", "SQL", "Python", "SSIS", "Azure Event Hubs"],
    },
    {
        title: "Power BI Developer",
        company: "Tata Consultancy Services (TCS)",
        location: "India",
        period: "Mar 2022 - Feb 2023",
        description:
            "Designed and developed 15+ Power BI dashboards and star-schema data models for a global MNC client, giving business users across multiple regions useful insights.",
        achievements: [
            "Implemented incremental refresh on high-volume fact tables, reducing refresh time from ~2 hours to under 20 minutes",
            "Used Performance Analyzer to optimise DAX and model design, improving report load time by ~40%",
            "Enabled large semantic model storage on Premium capacity to support datasets beyond 10 GB",
            "Deployed row-level security (RLS) by region and business unit in line with client data access policies",
            "Wrote complex T-SQL (CTEs, window functions, multi-table joins) to build source views for semantic models",
        ],
        technologies: ["Power BI", "DAX", "Power Query", "T-SQL", "RLS", "Premium Capacity"],
    },
]

// ---------------------------------------------------------------------------
// 4. EDUCATION
// ---------------------------------------------------------------------------
export const education = [
    {
        degree: "MSc in Data Analytics",
        institution: "National College of Ireland",
        period: "Jan 2025 - Jan 2026",
        grade: "2.1",
        description:
            "Dissertation: Risk-Adaptive Triple-Stream Vision Transformer for Dermatological Triage — a multi-stream Vision Transformer in PyTorch with uncertainty quantification and attention-based explainability.",
        highlights: ["Vision Transformers", "PyTorch", "Uncertainty Quantification", "Explainable AI", "Spark & Airflow", "Power BI"],
    },
    {
        degree: "B.Tech in Electrical and Electronics Engineering",
        institution: "APJ Abdul Kalam Technological University, India",
        period: "2016 - 2020",
        grade: "",
        description:
            "Department Association Secretary: coordinated departmental activities, facilitated communication between students and faculty, and supported academic and extracurricular events.",
        highlights: ["Department Association Secretary", "Event Organisation", "Student-Faculty Liaison"],
    },
]

// ---------------------------------------------------------------------------
// 5. CERTIFICATIONS & AWARDS — paste each "View Credential" link into `link`
// ---------------------------------------------------------------------------
export const certifications = [
    { name: "Fabric Data Engineer Associate", code: "DP-700", issuer: "Microsoft", link: "" },
    { name: "Power BI Data Analyst Associate", code: "PL-300", issuer: "Microsoft", link: "" },
    { name: "Azure Data Engineer Associate", code: "DP-203", issuer: "Microsoft", link: "" },
    { name: "Azure Data Scientist Associate", code: "DP-100", issuer: "Microsoft", link: "" },
    { name: "Azure Data Fundamentals", code: "DP-900", issuer: "Microsoft", link: "" },
    { name: "Azure AI Fundamentals", code: "AI-900", issuer: "Microsoft", link: "" },
]

export const awards = [
    {
        name: "On the Spot Award",
        issuer: "Tata Consultancy Services (TCS)",
        description:
            "Recognised for outstanding contributions to development, system optimisation and technical problem solving during critical project phases.",
    },
]

// ---------------------------------------------------------------------------
// 6. PROJECTS — add `image` (import a picture) and `github`/`demo` links later
// ---------------------------------------------------------------------------
export const projects = [
    {
        title: "Dermatological Triage ViT",
        description:
            "MSc dissertation: a Risk-Adaptive Triple-Stream Vision Transformer built in PyTorch and trained on dermatoscopic images. It reached 89.3% accuracy, outperforming ResNet-50, ViT-B/16 and MobileNetV3. Uncertainty quantification and attention-based explainability reduced calibration error by 56% and flagged 68% of misclassifications for clinical review.",
        icon: SiPytorch,
        technologies: ["PyTorch", "Vision Transformer", "Python", "Uncertainty Quantification", "Explainable AI"],
        features: ["89.3% accuracy", "Beat ResNet-50, ViT-B/16, MobileNetV3", "56% lower calibration error", "68% of misclassifications flagged"],
        github: "",
        demo: "",
        category: "AI / ML",
    },
    {
        title: "Crime Analytics Pipeline",
        description:
            "Built a Spark-Airflow-AWS pipeline to automate ETL and analyse 20+ years of crime data, with Power BI insights on top — demonstrating production-style data management, batch scheduling and pipeline monitoring.",
        icon: SiApacheairflow,
        technologies: ["Apache Spark", "Apache Airflow", "AWS", "Power BI", "Python"],
        features: ["Automated ETL", "20+ years of data", "Batch scheduling", "Pipeline monitoring", "Power BI insights"],
        github: "",
        demo: "",
        category: "Data Engineering",
    },
    {
        title: "Workforce Analytics Data Pipeline",
        description:
            "Integrated, cleaned and transformed workforce datasets using Python, SQL and Power Query, then built interactive Power BI dashboards to analyse workforce trends and support data-driven planning and operational decisions.",
        icon: SiPython,
        technologies: ["Python", "SQL", "Power Query", "Power BI"],
        features: ["Data integration & cleaning", "Transformation pipeline", "Interactive dashboards", "Workforce trend analysis"],
        github: "",
        demo: "",
        category: "Data Engineering",
    },
    {
        title: "BI & CRM Framework (Air India)",
        description:
            "Integrated Salesforce CRM with five Power BI report designs covering operational performance and sentiment, improving on-time performance reporting by approximately 30%.",
        icon: SiSalesforce,
        technologies: ["Salesforce CRM", "Power BI", "DAX", "Data Modelling"],
        features: ["CRM integration", "5 report designs", "Operational performance", "Sentiment reporting", "~30% better OTP reporting"],
        github: "",
        demo: "",
        category: "Business Intelligence",
    },
]

export const projectCategories = ["All", "Data Engineering", "Business Intelligence", "AI / ML"]

// ---------------------------------------------------------------------------
// 7. SEO / SITE SETTINGS
// ---------------------------------------------------------------------------
export const site = {
    url: "", // your live URL once deployed, e.g. "https://sarandas.vercel.app/"
}


import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(scriptDir, "..");
const productDir = path.resolve(appDir, "..");
const docsDir = path.join(productDir, "docs");
const assetsDir = path.join(docsDir, "assets");
const { jsPDF } = createRequire(path.join(docsDir, "package.json"))("jspdf");
const pdfPath = path.join(docsDir, "CARDZIP-SUPPORTPULSE-AI-BUYER-GUIDE.pdf");
const markdownPath = path.join(docsDir, "CARDZIP-SUPPORTPULSE-AI-BUYER-GUIDE.md");

const pages = [
  {
    title: "Product overview",
    lead: "SupportPulse AI is a three-part customer-support interface demonstration. The mobile app, agent workspace, and admin preview are separate frontends for exploring support workflows.",
    groups: [
      {
        heading: "Included",
        bullets: [
          "Expo mobile app for support inboxes, conversations, AI reply experiments, knowledge articles, customer records, profile, and settings.",
          "Vite agent workspace for an inbox, customer conversations, a knowledge library, reply suggestions, and workspace settings.",
          "Vite admin preview for sample organization metrics, users, activity, and service status.",
        ],
      },
      {
        heading: "Important scope",
        text: "These are local-first demos, not a connected support platform. There is no shared application server, production database, real AI-provider connection, live billing, or integrated third-party support service. Sample information is illustrative.",
      },
      {
        heading: "Package map",
        bullets: [
          "ai-customer-support-app: Expo / React Native mobile application.",
          "ai-customer-support-agent/ai-customer-support: Vite agent workspace.",
          "ai-customer-support-admin/ai-customer-support: Vite admin preview.",
        ],
      },
    ],
  },
  {
    title: "Install and start",
    lead: "Install dependencies in each frontend separately. Run commands from that app’s directory; each has its own package manifest.",
    groups: [
      {
        heading: "Mobile app",
        bullets: [
          "Open ai-customer-support-app and run npm install.",
          "Run npm run web for the browser version or npm start to open the Expo development tools.",
          "The Expo app can also be opened on a configured Android or iOS development device.",
        ],
      },
      {
        heading: "Agent workspace",
        bullets: [
          "Open ai-customer-support-agent/ai-customer-support and run npm install.",
          "Run npm run dev and open the local address printed by Vite.",
          "Use npm run build to create a Vite production bundle; this does not add a backend.",
        ],
      },
      {
        heading: "Admin preview",
        bullets: [
          "Open ai-customer-support-admin/ai-customer-support and run npm install.",
          "Run npm run dev and open the local address printed by Vite.",
          "Use npm run build for a static frontend bundle. Admin data remains sample/demo data.",
        ],
      },
      {
        heading: "Demo sign-ins",
        text: "Mobile and agent: alex@northstar.com / support123. Admin preview: admin@supportpulse.ai / pulse-demo. These are demonstration credentials only. Do not reuse them for real accounts or expose demo sign-in as production authentication.",
      },
    ],
  },
  {
    title: "Mobile app tour",
    lead: "The mobile app provides a guided support experience with local sign-in and sample customer-service data.",
    groups: [
      {
        heading: "Main areas",
        bullets: [
          "Home: overview and shortcuts into support work.",
          "Inbox and conversation details: browse sample requests and inspect a conversation.",
          "AI Studio: try locally generated reply suggestions.",
          "Explore: search knowledge articles and inspect article or customer details.",
          "Profile and settings: edit the local profile and adjust demo preferences.",
        ],
      },
      {
        heading: "Sign-in and onboarding",
        text: "Use the demo account above or create a local demo account. Onboarding and authentication demonstrate client-side flows only; no account is created on a remote identity service.",
      },
      {
        heading: "Keyboard and navigation",
        text: "Forms use shared keyboard avoidance so their content can move and scroll above the on-screen keyboard. Expo Router organizes the screens under the app’s route tree.",
      },
      {
        heading: "Persistence",
        text: "On web, app state is stored in browser localStorage. On native, the app uses AsyncStorage. Clearing browser/site data or reinstalling/clearing app data may remove locally saved demo state.",
      },
    ],
  },
  {
    title: "Agent workspace tour",
    lead: "The agent frontend is a Vite single-page application for exploring day-to-day support workflows from an agent’s perspective.",
    groups: [
      {
        heading: "Workspace features",
        bullets: [
          "Inbox views for browsing and selecting sample support conversations.",
          "Conversation details for reviewing a customer request and trying a suggested response.",
          "Knowledge base for browsing and maintaining demo support articles.",
          "Customer and settings areas for inspecting sample records and interface preferences.",
        ],
      },
      {
        heading: "Try a support workflow",
        text: "Sign in with the agent demo account, open an inbox item, read its customer context, consult a related knowledge article, and test a suggested response. Treat displayed changes as local demo state; they are not sent to a real customer.",
      },
      {
        heading: "Build and preview",
        bullets: [
          "npm run dev starts the local Vite development server.",
          "npm run build creates the static frontend bundle.",
          "npm run preview previews that bundle locally; it does not connect the workspace to a support API.",
        ],
      },
    ],
  },
  {
    title: "Admin preview tour",
    lead: "The admin frontend demonstrates an overview and organization-management presentation. Its dashboards and records are sample content, not operational reporting.",
    groups: [
      {
        heading: "Preview areas",
        bullets: [
          "Overview cards and charts for illustrative support activity and business metrics.",
          "User, activity-log, and service-status views populated with example records.",
          "An admin demo sign-in screen for previewing the interface.",
        ],
      },
      {
        heading: "Interpret metrics carefully",
        text: "Revenue, subscriptions, customer counts, model usage, and service health are not read from live billing, infrastructure, or AI provider APIs. They do not represent real business or system health.",
      },
      {
        heading: "Admin demo access",
        text: "Use admin@supportpulse.ai / pulse-demo. This is a fixed demo login, not a secure role-based authorization system. Do not use it to protect real administration functions.",
      },
    ],
  },
  {
    title: "Support workflow",
    lead: "Use the three frontends to demonstrate a support journey. Their stores are independent, so work done in one app does not synchronize to the others.",
    groups: [
      {
        heading: "Suggested walkthrough",
        bullets: [
          "Open the mobile or agent app and sign in with its demo account.",
          "Review an inbox item and identify the customer’s question and relevant context.",
          "Search the knowledge base for an applicable answer.",
          "Try a locally generated reply suggestion and edit it before treating it as a draft.",
          "Review the admin preview separately to show how a future organization dashboard might be presented.",
        ],
      },
      {
        heading: "Safe demonstration practices",
        text: "Use fictional data only. Do not paste customer personal information, credentials, payment data, health information, or confidential business information into these demos. Suggestions are examples, not verified support advice.",
      },
      {
        heading: "No cross-app sync",
        text: "The mobile app, agent workspace, and admin preview each run their own frontend and local/sample state. Creating a record or changing an item in one does not update the other two.",
      },
    ],
  },
  {
    title: "AI and knowledge behavior",
    lead: "The “AI” reply experience is a local JavaScript demonstration. It is not a remote large-language-model integration.",
    groups: [
      {
        heading: "Reply suggestions",
        text: "The demo analyzes text using local rule-based logic and sample support context to produce a suggested reply. It does not call an AI provider, send prompts to a server, or guarantee that a response is accurate, complete, current, or safe to send.",
      },
      {
        heading: "Knowledge articles",
        text: "Sample articles help demonstrate search and agent workflows. A production knowledge service would need managed content, access controls, publishing/version history, retrieval, and a way to keep answers grounded in approved sources.",
      },
      {
        heading: "Human review",
        bullets: [
          "Verify account, policy, product, and troubleshooting details against authoritative sources.",
          "Remove unsupported promises and sensitive details from any draft.",
          "Keep a human agent responsible for approval and sending.",
          "Do not represent the local reply lab as an autonomous or production AI system.",
        ],
      },
    ],
  },
  {
    title: "Data, privacy, and security",
    lead: "The frontends are suitable for local exploration with fictional data, not for storing or processing real customer information.",
    groups: [
      {
        heading: "Where demo state lives",
        bullets: [
          "Mobile web: browser localStorage on the current browser and origin.",
          "Mobile native: device AsyncStorage.",
          "Agent/admin: frontend-local demo state and sample data; no shared application API or production database.",
        ],
      },
      {
        heading: "Limitations",
        text: "Local storage is not a secure database or identity system. Demo credentials and logic ship with frontend code and can be inspected. There is no server-side authorization, audit-grade event stream, encryption/key management service, backup policy, retention controls, or tenant isolation.",
      },
      {
        heading: "Before handling real data",
        bullets: [
          "Implement secure server-side authentication, authorization, and tenant boundaries.",
          "Use a production database and define encryption, backups, retention, deletion, and audit policies.",
          "Remove hard-coded demo credentials; protect secrets on the server.",
          "Complete a privacy, security, and compliance review for the intended jurisdiction and data types.",
        ],
      },
    ],
  },
  {
    title: "Android APK build",
    lead: "The Expo project is configured for EAS Android APK output. These steps start an actual cloud build; they are separate from preparing the configuration.",
    groups: [
      {
        heading: "Prerequisites",
        bullets: [
          "Install Node.js and dependencies in ai-customer-support-app.",
          "Sign in to an Expo account with EAS build access.",
          "Install EAS CLI globally or invoke it with npx.",
        ],
      },
      {
        heading: "Build preview APK",
        text: "From the mobile app directory, run: npx eas-cli build --platform android --profile preview",
      },
      {
        heading: "Build production-profile APK",
        text: "Run: npx eas-cli build --platform android --profile production. Both configured Android profiles use buildType apk; the command uploads/submits a cloud build request and does not guarantee a completed build or store approval.",
      },
      {
        heading: "App identity and icon",
        text: "The Android application ID is com.cardzip.supportpulseai. Expo configuration uses the 512 × 512 SupportPulse icon at assets/images/icon.png. Check app.json and eas.json before changing identifiers or build profiles.",
      },
      {
        heading: "After submission",
        text: "Follow the build URL printed by EAS, wait for the build to complete, then download and test the APK on supported Android devices. No APK is included merely by running this documentation generator.",
      },
    ],
  },
  {
    title: "Troubleshooting",
    lead: "Check that commands run from the intended app folder and that the required runtime is installed.",
    groups: [
      {
        heading: "Install or startup problems",
        bullets: [
          "“Missing script” or package errors: confirm the terminal is in the correct app folder and run npm install there.",
          "Port already in use: use the alternate port offered by Vite or stop only the process you own.",
          "Blank or stale browser view: check the terminal for compile errors and refresh after the server is ready.",
        ],
      },
      {
        heading: "Mobile app issues",
        bullets: [
          "Expo cannot find a device: use the Expo development tools and confirm the device and computer can reach one another.",
          "Old local account/data appears: clear the app’s site data or device app data; this removes local demo state.",
          "Keyboard obscures a form: test the current screen in the supported Expo runtime and report the device, OS, and steps to reproduce.",
        ],
      },
      {
        heading: "EAS APK issues",
        bullets: [
          "Authentication or permission error: sign in with the Expo account that owns or can access the EAS project.",
          "Build failure: open the EAS build logs and address the first build error; a valid profile does not guarantee successful cloud compilation.",
          "Wrong artifact type: check the selected profile in eas.json and verify the completed build artifact is an APK.",
        ],
      },
    ],
  },
  {
    title: "Production readiness checklist",
    lead: "Treat this project as a UI and workflow prototype. A live support service requires substantial backend, security, and operational work.",
    groups: [
      {
        heading: "Core integrations",
        bullets: [
          "Create a documented backend API and persistent database shared by the client applications.",
          "Integrate real identity, role-based permissions, support ticket lifecycle, customer records, and approved knowledge sources.",
          "If AI is required, connect through a secured server-side provider integration with logging, rate limits, privacy controls, and evaluation.",
        ],
      },
      {
        heading: "Operations and assurance",
        bullets: [
          "Replace all fixed demo credentials, sample metrics, and mock activity with controlled production services.",
          "Add input validation, error handling, monitoring, backups, migration strategy, and recovery procedures.",
          "Test accessibility, performance, supported devices/browsers, security boundaries, privacy obligations, and release processes.",
          "Review third-party package licenses and obtain legal approval for the intended distribution and branding.",
        ],
      },
      {
        heading: "Release decision",
        text: "Do not market demo metrics as actual performance, describe the local reply helper as a connected AI service, or use these frontends to store real customer data until the required integrations and reviews are complete.",
      },
    ],
  },
  {
    title: "License and handover",
    lead: "This guide documents the SupportPulse AI customer-support frontend demonstrations in the Cardzip workspace.",
    groups: [
      {
        heading: "What this handover covers",
        text: "The mobile app, agent workspace, admin preview, their local demo workflows, and the EAS APK configuration described in this guide. A configured APK profile is not itself a built or certified release.",
      },
      {
        heading: "Third-party components",
        text: "The project uses Expo, React Native, React, Vite, and other open-source packages. Each dependency remains subject to its own license and terms. Review the package manifests and upstream notices before commercial distribution.",
      },
      {
        heading: "Before redistribution",
        text: "Confirm the right to use and distribute all source code, names, logos, images, fonts, and other assets included in your copy. This guide is informational and is not legal advice or a substitute for a signed commercial license.",
      },
      {
        heading: "Prepared for",
        text: "Cardzip SupportPulse AI\nBuyer documentation and setup handover",
      },
    ],
  },
];

function markdownFromPages() {
  const sections = pages.map((page, index) => {
    const groups = page.groups
      .map((group) => {
        const content = group.bullets
          ? group.bullets.map((item) => `- ${item}`).join("\n")
          : group.text;
        return `### ${group.heading}\n\n${content}`;
      })
      .join("\n\n");
    return `## ${index + 1}. ${page.title}\n\n${page.lead}\n\n${groups}`;
  });
  return [
    "# Cardzip SupportPulse AI — Buyer Guide",
    "",
    "> Detailed setup and product guide for the mobile app, agent workspace, and admin preview.",
    "> These are separate, local-first demonstrations; see the scope and security sections before use.",
    "",
    ...sections,
    "",
    "---",
    "",
    "Prepared for Cardzip SupportPulse AI. Third-party dependencies and included brand assets remain subject to their respective licenses and permissions.",
    "",
  ].join("\n");
}

function drawHeader(doc, pageNumber, title) {
  const width = doc.internal.pageSize.getWidth();
  doc.setFillColor(19, 34, 57);
  doc.rect(0, 0, width, 86, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("CARDZIP  /  SUPPORTPULSE AI", 48, 29);
  doc.setFontSize(19);
  doc.text(title, 48, 59, { maxWidth: width - 96 });
  doc.setTextColor(76, 96, 119);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("SUPPORTPULSE AI  •  BUYER GUIDE", 48, 762);
  doc.text(String(pageNumber).padStart(2, "0"), width - 48, 762, { align: "right" });
  doc.setDrawColor(224, 231, 238);
  doc.line(48, 744, width - 48, 744);
}

function drawPage(doc, page, index) {
  const width = doc.internal.pageSize.getWidth();
  drawHeader(doc, index + 1, page.title);
  let y = 112;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(47, 64, 82);
  const leadLines = doc.splitTextToSize(page.lead, width - 96);
  doc.text(leadLines, 48, y, { lineHeightFactor: 1.38 });
  y += leadLines.length * 15 + 18;

  for (const group of page.groups) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 139, 131);
    doc.text(group.heading.toUpperCase(), 48, y);
    y += 17;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.4);
    doc.setTextColor(47, 64, 82);

    if (group.bullets) {
      for (const item of group.bullets) {
        const lines = doc.splitTextToSize(item, width - 122);
        doc.setFillColor(15, 139, 131);
        doc.circle(54, y - 3, 2, "F");
        doc.text(lines, 66, y, { lineHeightFactor: 1.28 });
        y += lines.length * 12.2 + 5;
      }
    } else {
      for (const paragraph of group.text.split("\n")) {
        const lines = doc.splitTextToSize(paragraph, width - 96);
        doc.text(lines, 48, y, { lineHeightFactor: 1.35 });
        y += lines.length * 12.8 + 5;
      }
    }
    y += 10;
  }

  if (y > 726) {
    throw new Error(`Content overflows page ${index + 1} (${page.title}); move some content to another page.`);
  }
}

function drawCover(doc) {
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  doc.setFillColor(19, 34, 57);
  doc.rect(0, 0, width, height, "F");
  doc.setFillColor(15, 139, 131);
  doc.rect(0, height - 19, width, 19, "F");

  const logoPath = path.join(assetsDir, "cardzip-logo.jpg");
  if (fs.existsSync(logoPath)) {
    doc.addImage(fs.readFileSync(logoPath).toString("base64"), "JPEG", 48, 46, 138, 50);
  }

  doc.setTextColor(98, 220, 207);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("PRODUCT GUIDE  /  SETUP HANDOVER", 52, 200);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(32);
  doc.text(["SUPPORTPULSE AI", "CUSTOMER SUPPORT"], 52, 251, { lineHeightFactor: 1.25 });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(16);
  doc.setTextColor(211, 224, 237);
  doc.text("Buyer guide", 52, 333);
  doc.setDrawColor(98, 220, 207);
  doc.setLineWidth(1.5);
  doc.line(52, 365, 155, 365);
  doc.setFontSize(11);
  doc.setTextColor(211, 224, 237);
  doc.text(
    doc.splitTextToSize(
      "A practical guide to the mobile app, agent workspace, admin preview, local demo behavior, and Android APK configuration.",
      width - 110,
    ),
    52,
    400,
    { lineHeightFactor: 1.5 },
  );
  doc.setFontSize(9);
  doc.setTextColor(171, 190, 208);
  doc.text("Prepared for Cardzip  •  December 2026", 52, height - 70);
  doc.text("13 pages  |  Mobile • Agent • Admin", 52, height - 49);
}

function main() {
  fs.mkdirSync(assetsDir, { recursive: true });
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter" });
  doc.setProperties({
    title: "Cardzip SupportPulse AI — Buyer Guide",
    subject: "Setup, workflow, and handover documentation",
    author: "Cardzip",
    creator: "SupportPulse AI documentation generator",
  });
  drawCover(doc);
  for (const [index, page] of pages.entries()) {
    doc.addPage("letter", "portrait");
    drawPage(doc, page, index);
  }

  const pdf = Buffer.from(doc.output("arraybuffer"));
  const pageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
  if (pageCount !== pages.length + 1) {
    throw new Error(`Expected ${pages.length + 1} PDF pages, found ${pageCount}.`);
  }
  fs.writeFileSync(pdfPath, pdf);
  fs.writeFileSync(markdownPath, markdownFromPages(), "utf8");
  console.log(`Created ${pdfPath} (${pageCount} pages, ${pdf.length} bytes)`);
  console.log(`Created ${markdownPath}`);
}

main();

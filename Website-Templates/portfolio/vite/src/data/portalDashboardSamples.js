export const sampleClients = [
  {
    id: "sample-client-ava",
    name: "Ava Morgan",
    handle: "ava-designs",
    email: "ava@example.test",
    createdAt: "2026-04-12T10:30:00.000Z",
  },
  {
    id: "sample-client-jordan",
    name: "Jordan Lee",
    handle: "jordancreates",
    email: "jordan@example.test",
    createdAt: "2026-05-03T14:15:00.000Z",
  },
  {
    id: "sample-client-sam",
    name: "Sam Rivera",
    handle: "samrivera",
    email: "sam@example.test",
    createdAt: "2026-05-22T08:45:00.000Z",
  },
];

export const sampleAdminRequests = [
  {
    id: "sample-request-ava",
    clientId: "sample-client-ava",
    clientName: "Ava Morgan",
    clientEmail: "ava@example.test",
    goal: "I would like feedback on how clearly my case studies explain the design decisions.",
    portfolioUrl: "https://example.test/ava",
    status: "requested",
    createdAt: "2026-06-02T09:30:00.000Z",
  },
  {
    id: "sample-request-jordan",
    clientId: "sample-client-jordan",
    clientName: "Jordan Lee",
    clientEmail: "jordan@example.test",
    goal: "Please review my portfolio homepage and suggest ways to make my work easier to scan.",
    portfolioUrl: "https://example.test/jordan",
    status: "confirmed",
    createdAt: "2026-05-28T15:10:00.000Z",
  },
  {
    id: "sample-request-sam",
    clientId: "sample-client-sam",
    clientName: "Sam Rivera",
    clientEmail: "sam@example.test",
    goal: "I want to make my portfolio more effective for product design applications.",
    portfolioUrl: "",
    status: "completed",
    createdAt: "2026-05-19T11:00:00.000Z",
  },
];

export const sampleClientRequests = [
  {
    id: "sample-client-request-1",
    goal: "I would like feedback on how clearly my case studies explain the design decisions.",
    portfolioUrl: "https://example.test/creator-portfolio",
    status: "confirmed",
    createdAt: "2026-05-28T15:10:00.000Z",
  },
  {
    id: "sample-client-request-2",
    goal: "Please review my homepage and help me make my work easier to scan.",
    portfolioUrl: "",
    status: "requested",
    createdAt: "2026-06-02T09:30:00.000Z",
  },
  {
    id: "sample-client-request-3",
    goal: "I would like practical next steps for tailoring my portfolio to product design roles.",
    portfolioUrl: "https://example.test/product-design",
    status: "completed",
    createdAt: "2026-05-14T12:00:00.000Z",
  },
];

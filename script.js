const screens = [
  { id: "cockpit", label: "Board Cockpit", icon: "01" },
  { id: "briefing", label: "Pre-Board Briefing", icon: "02" },
  { id: "meeting", label: "Live Board Meeting", icon: "03" },
  { id: "agents", label: "Agents", icon: "04" },
  { id: "simulator", label: "Decision Simulator", icon: "05" },
  { id: "evidence", label: "Evidence Centre", icon: "06" },
  { id: "actions", label: "Action Register", icon: "07" },
  { id: "connections", label: "Data Connections", icon: "08" }
];

const state = {
  screen: "cockpit",
  persona: "Board Chair",
  activeQuestion: "fy27-threats",
  activeAgenda: "Strategic threats",
  selectedOption: "b",
  evidenceSearch: "",
  actions: {}
};

const metrics = [
  { label: "Company Health Score", value: "82", detail: "Stable with targeted board attention required", status: "green" },
  { label: "FY27 Revenue Plan", value: "$38.5m", detail: "Current forecast $36.9m, 96% of plan", status: "amber" },
  { label: "Weighted Pipeline", value: "$21.4m", detail: "Government pipeline up 40% in 60 days", status: "green" },
  { label: "Cash Position", value: "$7.8m", detail: "8.6 months operating runway", status: "green" },
  { label: "Forecast Confidence", value: "72%", detail: "Late-stage confidence weakened by 9 points", status: "amber" },
  { label: "Customer Health", value: "78%", detail: "Three strategic accounts showing churn risk", status: "amber" },
  { label: "Delivery Risk", value: "Medium", detail: "Two projects at margin erosion risk", status: "red" },
  { label: "People / Utilisation", value: "86%", detail: "Cloud and agentic AI squads above target", status: "amber" }
];

const chartRows = [
  ["Revenue forecast", 96],
  ["Pipeline coverage", 128],
  ["Forecast confidence", 72],
  ["Utilisation", 86],
  ["Customer health", 78]
];

const changes = [
  "Government opportunity volume has increased materially, but conversion has declined from 33% to 28%.",
  "Two fixed-price delivery projects are now forecast to exceed planned effort by more than 20%.",
  "Strategic customer engagement has softened across three accounts linked to FY27 expansion revenue.",
  "A new competitor has launched an AI agent platform aimed at financial services.",
  "Canberra acquisition scan identified five consultancies matching Simplyai criteria."
];

const marketAlerts = [
  { title: "Public sector demand signal", detail: "AI assurance, policy automation and GovAI pilots have increased across Canberra tender activity.", status: "green" },
  { title: "Financial services competitor launch", detail: "A specialist agent platform is now targeting mid-tier financial services transformation budgets.", status: "amber" },
  { title: "Regulatory watch", detail: "New procurement guidance may increase evidence and model governance requirements.", status: "amber" }
];

const briefing = {
  risks: [
    "Government pipeline has increased but conversion rate has declined.",
    "Two major delivery projects are at risk of margin erosion.",
    "Three strategic customers show declining engagement.",
    "Agentic AI pillar lead transition requires executive attention.",
    "Forecast confidence has weakened in late-stage opportunities."
  ],
  opportunities: [
    "Strong growth in Canberra and public sector AI demand.",
    "Potential packaged GovAI offer.",
    "Expansion of agentic automation proposition.",
    "Microsoft ecosystem partnerships.",
    "Acquisition of a small Canberra-based AI consultancy."
  ],
  decisions: [
    "Approve a two-quarter Government AI Growth Pod trial.",
    "Confirm executive sponsorship for three at-risk strategic customers.",
    "Endorse delivery capacity intervention for two high-risk projects."
  ],
  questions: [
    "Which late-stage government opportunities have the highest probability of slipping?",
    "What evidence supports the current FY27 forecast confidence?",
    "Where is delivery capacity constraining revenue conversion?",
    "What would materially improve customer expansion confidence within 30 days?",
    "Which acquisition criteria matter most before commencing outreach?"
  ],
  changes: [
    "FY27 forecast reduced by $1.6m against plan since the last board pack.",
    "Canberra public sector pipeline grew by $4.2m weighted value.",
    "Delivery margin risk increased by 6 percentage points across active projects.",
    "Customer health score declined across three named strategic accounts."
  ],
  focus: [
    "Revenue conversion, not demand generation.",
    "Delivery capacity and margin protection.",
    "Strategic account intervention.",
    "Board appetite for dedicated government growth investment."
  ]
};

const agenda = [
  "Strategic threats",
  "Growth opportunities",
  "Financial performance",
  "Customer and delivery risk",
  "People and capability",
  "Decisions required",
  "Actions and next steps"
];

const strategicThreatFeed = [
  { time: "08:31", title: "Threat scan", detail: "Government conversion decline now has direct FY27 plan exposure if not corrected within two sales cycles." },
  { time: "08:38", title: "Customer signal", detail: "Three strategic accounts show reduced platform usage, slower sponsor response and higher support intensity." },
  { time: "08:46", title: "Delivery signal", detail: "Two active projects have projected effort overruns above 20%, increasing delivery margin risk." },
  { time: "08:52", title: "Concentration signal", detail: "Three accounts represent 34% of forecast expansion revenue, increasing sensitivity to sponsor disengagement." }
];

const strategicThreatQuestions = [
  {
    id: "fy27-threats",
    text: "What are the three biggest threats to our FY27 plan?",
    answer: "The three biggest threats are government conversion decline, delivery capacity pressure, and customer concentration risk.",
    evidence: [
      "Government pipeline is up 40%, but conversion has dropped 15% over the past 60 days.",
      "Two major projects are forecast to exceed planned effort by more than 20%.",
      "Three strategic accounts represent a high proportion of forecast expansion revenue and show reduced engagement."
    ],
    sources: "HubSpot, Jira, Zendesk, Xero, board pack notes",
    confidence: "High",
    assumptions: "Current sales stages are accurate and delivery estimates include known resource constraints.",
    action: "Approve a focused government conversion sprint, review delivery resourcing, and assign executive sponsors to the three at-risk strategic accounts."
  },
  {
    id: "customers-risk",
    text: "Which customers are most at risk?",
    answer: "The highest risk sits in three strategic accounts: one federal department, one financial services client and one trans-Tasman enterprise account.",
    evidence: [
      "Usage has declined for four consecutive weeks across two customer environments.",
      "Support tickets increased 22% in the same period.",
      "Expansion opportunities rely on sponsors who have not engaged since the last QBR."
    ],
    sources: "Zendesk, HubSpot, SharePoint QBR notes",
    confidence: "Medium-high",
    assumptions: "Support intensity is a reliable proxy for health in the absence of direct NPS updates.",
    action: "Assign executive sponsors and request account-level recovery plans before the next executive meeting."
  },
  {
    id: "pipeline-strongest",
    text: "Where is our pipeline strongest?",
    answer: "Pipeline is strongest in Canberra public sector AI assurance, data platform modernisation and agentic workflow automation.",
    evidence: [
      "Canberra weighted pipeline grew by $4.2m since the previous board cycle.",
      "Public sector AI assurance opportunities have the fastest stage progression.",
      "Microsoft-aligned cloud and data work is creating adjacency into agentic automation."
    ],
    sources: "HubSpot, market intelligence feed, Microsoft partner notes",
    confidence: "High",
    assumptions: "Current tender timing remains aligned to agency procurement cycles.",
    action: "Prioritise packaged GovAI positioning and focus senior sales attention on the top five public sector opportunities."
  },
  {
    id: "delivery-margin",
    text: "Which delivery risks could affect margin?",
    answer: "Two fixed-price projects and one under-scoped automation stream carry the highest near-term margin exposure.",
    evidence: [
      "Two projects are tracking more than 20% above planned effort.",
      "Specialist cloud and agentic AI roles are operating above target utilisation.",
      "Backlog volatility has increased on one customer programme."
    ],
    sources: "Jira, Azure DevOps, Employment Hero, project status reports",
    confidence: "Medium",
    assumptions: "No additional scope relief or change requests are approved this month.",
    action: "Approve a delivery intervention, refresh estimates, and escalate commercial change control where scope has moved."
  },
  {
    id: "changed",
    text: "What has changed since the last board pack?",
    answer: "The board should note stronger public sector demand, weaker late-stage conversion, higher delivery margin pressure and softer engagement in three strategic accounts.",
    evidence: changes,
    sources: "HubSpot, Jira, Zendesk, Xero, SharePoint",
    confidence: "High",
    assumptions: "Synthetic board pack baseline represents the previous quarterly pack.",
    action: "Move the meeting discussion from retrospective performance to conversion, delivery capacity and strategic account intervention."
  },
  {
    id: "decision-today",
    text: "What decision should the board make today?",
    answer: "The board should approve a dedicated Government AI Growth Pod for two quarters with clear revenue, conversion and delivery metrics.",
    evidence: [
      "Demand is growing fastest in Canberra and public sector AI use cases.",
      "Existing structure is converting less efficiently as opportunity volume increases.",
      "Acquisition should remain a second-stage option until organic conversion metrics are improved."
    ],
    sources: "HubSpot, Xero, Employment Hero, market intelligence feed",
    confidence: "High",
    assumptions: "Leadership can allocate a small cross-functional pod without destabilising active delivery.",
    action: "Approve Option B and require a board update after two monthly trading cycles."
  }
];

function meetingQuestion(id, text, answer, evidenceItems, sources, confidence, assumptions, action) {
  return {
    id,
    text,
    answer,
    evidence: evidenceItems,
    sources,
    confidence,
    assumptions,
    action
  };
}

const meetingData = {
  "Strategic threats": {
    feed: strategicThreatFeed,
    questions: strategicThreatQuestions.filter((item) =>
      ["fy27-threats", "customers-risk", "changed"].includes(item.id)
    )
  },
  "Growth opportunities": {
    feed: [
      { time: "09:02", title: "Canberra demand", detail: "Weighted public sector pipeline has increased by $4.2m, led by AI assurance and workflow automation opportunities." },
      { time: "09:07", title: "Packaged offer signal", detail: "Six recent pursuits share a repeatable GovAI discovery, assurance and implementation pattern." },
      { time: "09:13", title: "Partner leverage", detail: "Microsoft co-sell activity could improve access to three enterprise and government accounts this quarter." },
      { time: "09:18", title: "Acquisition optionality", detail: "Five Canberra consultancies meet the initial capability, sector access and cultural fit screen." }
    ],
    questions: [
      strategicThreatQuestions.find((item) => item.id === "pipeline-strongest"),
      meetingQuestion(
        "growth-best-bet",
        "Which growth opportunity has the best risk-adjusted return?",
        "A two-quarter Government AI Growth Pod has the strongest risk-adjusted return because it targets demonstrated demand without immediate acquisition integration risk.",
        [
          "Canberra weighted pipeline has grown by $4.2m since the previous board cycle.",
          "Six pursuits share enough common requirements to support a packaged GovAI offer.",
          "The pod can be funded within the current cash position and measured before further investment."
        ],
        "HubSpot, Xero, SharePoint pursuit reviews, market intelligence feed",
        "High",
        "A small cross-functional team can be allocated without materially weakening active delivery.",
        "Approve a two-quarter pod with conversion, revenue, gross margin and client reference targets."
      ),
      meetingQuestion(
        "growth-partnerships",
        "Where could partnerships accelerate growth fastest?",
        "Microsoft-aligned public sector and enterprise pursuits offer the fastest partnership-led route to market.",
        [
          "Three target accounts already have active Microsoft transformation programmes.",
          "Co-sell introductions could shorten access to economic buyers.",
          "Simplyai's data, cloud and agentic AI capabilities align to current partner demand."
        ],
        "Microsoft partner notes, HubSpot, market intelligence feed",
        "Medium-high",
        "Partner sponsorship and co-sell capacity remain available during the next two quarters.",
        "Nominate an executive alliance owner and build joint account plans for the top three opportunities."
      )
    ]
  },
  "Financial performance": {
    feed: [
      { time: "09:24", title: "Revenue position", detail: "FY27 forecast is $36.9m against a $38.5m plan, leaving a $1.6m gap requiring conversion action." },
      { time: "09:29", title: "Cash position", detail: "Cash of $7.8m represents 8.6 months of operating runway under the current synthetic cost base." },
      { time: "09:35", title: "Margin movement", detail: "Forecast delivery margin has reduced by 2.1 points, concentrated in two fixed-price projects." },
      { time: "09:41", title: "Forecast confidence", detail: "Confidence has fallen to 72% as three late-stage opportunities carry timing and procurement uncertainty." }
    ],
    questions: [
      meetingQuestion(
        "finance-plan-gap",
        "What is driving the gap to the FY27 revenue plan?",
        "The $1.6m gap is primarily driven by weaker government conversion, delayed enterprise procurement and reduced expansion confidence in three strategic accounts.",
        [
          "Government opportunity volume is up, but conversion has declined from 33% to 28%.",
          "Two enterprise opportunities have moved expected close dates into the following quarter.",
          "At-risk accounts contribute $0.7m of forecast expansion revenue."
        ],
        "HubSpot, Xero, account plans, forecast commentary",
        "High",
        "Opportunity values and expected close dates are current as at the synthetic reporting cut-off.",
        "Require a recovery bridge by revenue source and review it monthly against leading conversion indicators."
      ),
      meetingQuestion(
        "finance-cash-investment",
        "How much investment capacity do we have?",
        "Simplyai can fund the proposed Government AI Growth Pod while maintaining prudent liquidity, but an acquisition would require tighter capital controls.",
        [
          "Current cash is $7.8m with 8.6 months of operating runway.",
          "The two-quarter pod is estimated to cost $0.9m.",
          "The acquisition option requires approximately $5.5m before integration costs."
        ],
        "Xero, workforce plan, decision simulator assumptions",
        "High",
        "Collections and baseline operating expenditure remain within forecast.",
        "Approve the pod within a capped envelope and retain acquisition as a gated second-stage decision."
      ),
      meetingQuestion(
        "finance-confidence",
        "Why has forecast confidence weakened?",
        "Forecast confidence has weakened because late-stage government opportunities now carry procurement timing risk and expansion revenue depends on three softer customer accounts.",
        [
          "Confidence has declined by 9 points to 72%.",
          "Three late-stage opportunities lack confirmed procurement milestones.",
          "Three expansion accounts show reduced sponsor engagement."
        ],
        "HubSpot, SharePoint pursuit notes, Zendesk",
        "Medium-high",
        "No material unrecorded opportunities offset the identified timing risk.",
        "Separate timing risk from win-probability risk and introduce evidence-based stage exit criteria."
      )
    ]
  },
  "Customer and delivery risk": {
    feed: [
      { time: "09:47", title: "Customer health", detail: "Three strategic accounts have declining usage, slower sponsor response and 22% higher support activity." },
      { time: "09:53", title: "Milestone risk", detail: "Project Aurora and Project Harbour are likely to miss planned milestones within six weeks." },
      { time: "09:59", title: "Margin exposure", detail: "The two highest-risk projects are forecast to exceed planned effort by 24% and 21%." },
      { time: "10:05", title: "Change control", detail: "One automation programme has accumulated unpriced scope through backlog growth and solution rework." }
    ],
    questions: [
      strategicThreatQuestions.find((item) => item.id === "customers-risk"),
      strategicThreatQuestions.find((item) => item.id === "delivery-margin"),
      meetingQuestion(
        "customer-intervention",
        "What interventions are required in the next 30 days?",
        "The immediate interventions are executive sponsorship for three accounts, delivery recovery plans for two projects and commercial change control on the under-scoped automation stream.",
        [
          "Three strategic accounts combine customer health decline with material expansion dependency.",
          "Two projects exceed the board's 20% effort variance threshold.",
          "One programme has scope growth without approved commercial coverage."
        ],
        "HubSpot, Zendesk, Jira, Azure DevOps, project status reports",
        "High",
        "Executive sponsors have capacity to engage and customers will accept recovery planning.",
        "Name accountable executives today and require fortnightly evidence of customer and delivery recovery."
      )
    ]
  },
  "People and capability": {
    feed: [
      { time: "10:11", title: "Utilisation pressure", detail: "Cloud and agentic AI specialists are operating at 91%, above the sustainable target range." },
      { time: "10:17", title: "Leadership transition", detail: "The Agentic AI pillar lead transition remains unresolved and is slowing capability decisions." },
      { time: "10:23", title: "Capability gap", detail: "Public sector sales engineering and AI assurance skills are the most constrained for the current pipeline." },
      { time: "10:29", title: "Retention signal", detail: "Four critical specialists have elevated retention risk based on workload and external market demand." }
    ],
    questions: [
      meetingQuestion(
        "people-capacity",
        "Where are our most material capacity constraints?",
        "The most material constraints are senior agentic AI delivery, cloud architecture and public sector sales engineering.",
        [
          "Specialist utilisation is 91% across the constrained capability groups.",
          "Five late-stage opportunities require overlapping senior technical support.",
          "Two delivery recovery plans depend on the same scarce roles."
        ],
        "Employment Hero, HubSpot resource requests, Jira",
        "High",
        "Recorded skills and forward allocations accurately represent available capacity.",
        "Ring-fence critical delivery capacity and approve targeted contractor or associate coverage for two quarters."
      ),
      meetingQuestion(
        "people-leadership",
        "What is the risk of the Agentic AI leadership transition?",
        "The transition creates moderate execution risk through slower proposition decisions, fragmented coaching and unclear ownership of capability investment.",
        [
          "Three proposition decisions remain unresolved beyond their target dates.",
          "Pipeline and delivery teams are escalating to multiple interim owners.",
          "The capability is central to both FY27 growth and current delivery recovery."
        ],
        "Leadership notes, capability roadmap, HubSpot, Jira",
        "Medium-high",
        "The role remains unfilled or without a single interim accountable executive.",
        "Appoint one interim accountable leader now and complete the permanent transition plan within 30 days."
      ),
      meetingQuestion(
        "people-retention",
        "Which capability retention risks need board visibility?",
        "Four specialists in agentic AI, cloud architecture and public sector assurance warrant board visibility because replacement lead times exceed current project tolerance.",
        [
          "The four roles support $6.1m of weighted pipeline and two high-risk projects.",
          "Workload and external demand indicators have increased.",
          "Succession coverage is limited for two roles."
        ],
        "Employment Hero, workforce plan, HubSpot, delivery allocations",
        "Medium",
        "Synthetic retention indicators are directionally reliable but have not been validated through direct stay interviews.",
        "Request targeted retention and succession plans without creating broad, untargeted remuneration changes."
      )
    ]
  },
  "Decisions required": {
    feed: [
      { time: "10:35", title: "Decision one", detail: "Approve or defer the two-quarter Government AI Growth Pod and its $0.9m investment envelope." },
      { time: "10:41", title: "Decision two", detail: "Confirm executive sponsors and recovery expectations for three strategic customer accounts." },
      { time: "10:47", title: "Decision three", detail: "Authorise delivery intervention and commercial change control on two high-risk projects." },
      { time: "10:53", title: "Decision sequencing", detail: "Defer acquisition outreach until organic government conversion metrics establish a clearer baseline." }
    ],
    questions: [
      strategicThreatQuestions.find((item) => item.id === "decision-today"),
      meetingQuestion(
        "decision-tradeoffs",
        "What are the key trade-offs in approving the Growth Pod?",
        "The board is trading $0.9m of near-term cost and some internal capacity movement for faster government conversion, a repeatable offer and better evidence before considering acquisition.",
        [
          "Option B has an estimated $4.8m revenue impact and positive three-point margin effect.",
          "The pod creates manageable people and delivery risk if capacity is ring-fenced.",
          "Maintaining the current structure is cheaper but slower and less likely to close the forecast gap."
        ],
        "Decision simulator, Xero, Employment Hero, HubSpot",
        "High",
        "The pod is governed with clear stop, continue and scale criteria.",
        "Approve Option B with a two-quarter time box and monthly board-level performance reporting."
      ),
      meetingQuestion(
        "decision-defer",
        "Which decision can safely be deferred?",
        "Direct acquisition outreach can be deferred while Simplyai validates organic conversion and finalises acquisition criteria.",
        [
          "Five potential targets have been identified, so immediate outreach is not required to preserve optionality.",
          "Acquisition integration risk is materially higher than the pod option.",
          "Two quarters of pod performance will improve valuation and capability-gap assumptions."
        ],
        "Market intelligence feed, M&A screen, decision simulator",
        "Medium-high",
        "No target is in an active competitive sale process.",
        "Maintain the target scan, refine criteria and return with a gated acquisition recommendation after the pod review."
      )
    ]
  },
  "Actions and next steps": {
    feed: [
      { time: "11:01", title: "Customer action", detail: "CEO to assign executive sponsors to three at-risk strategic accounts by 21 June." },
      { time: "11:05", title: "Growth action", detail: "Chief Growth Officer to deliver a government conversion improvement plan by 18 June." },
      { time: "11:09", title: "Delivery action", detail: "COO to complete capacity and commercial recovery reviews for two projects by 14 June." },
      { time: "11:13", title: "Investment action", detail: "CFO to prepare the Government AI Growth Pod business case and control metrics by 28 June." }
    ],
    questions: [
      meetingQuestion(
        "actions-critical",
        "Which actions are most critical before the next board cycle?",
        "The critical actions are the government conversion plan, delivery recovery reviews and executive sponsorship of three strategic accounts.",
        [
          "Together these actions address the three largest threats to the FY27 plan.",
          "Each has a due date within the next 20 days.",
          "Delay would reduce confidence in the next forecast and board decision cycle."
        ],
        "Action register, HubSpot, Jira, Zendesk",
        "High",
        "Named executives accept ownership and due dates.",
        "Confirm owners in the meeting and require a concise exception report for any action that slips."
      ),
      meetingQuestion(
        "actions-accountability",
        "Where is accountability unclear?",
        "Accountability is least clear for the Agentic AI leadership transition and the cross-functional ownership of Government AI Growth Pod design.",
        [
          "The pillar lead transition has multiple interim contributors but no single accountable executive.",
          "The pod spans growth, delivery, finance and people decisions.",
          "Current actions assign outputs but not final decision rights."
        ],
        "Action register, leadership notes, capability roadmap",
        "High",
        "The board expects one accountable owner for each cross-functional outcome.",
        "Name an interim Agentic AI leader and a single executive sponsor for the Growth Pod before closing the meeting."
      ),
      meetingQuestion(
        "actions-monitoring",
        "What should the board monitor between meetings?",
        "The board should monitor government conversion, project effort variance, strategic account engagement and completion of the four high-priority actions.",
        [
          "These indicators provide the earliest evidence of whether today's interventions are working.",
          "All can be refreshed at least weekly from synthetic source systems.",
          "Threshold breaches can be escalated without waiting for the next quarterly pack."
        ],
        "HubSpot, Jira, Zendesk, action register",
        "High",
        "Source data remains current and accountable executives validate exceptions.",
        "Issue a fortnightly board pulse with only threshold breaches, decisions and overdue actions."
      )
    ]
  }
};

const agents = [
  {
    id: "chief",
    name: "Board Chief of Staff Agent",
    insight: "Today's board focus should be government conversion, delivery capacity and strategic account intervention.",
    severity: "Amber",
    updated: "08:30 AEST",
    systems: "SharePoint, HubSpot, Jira, Xero",
    detail: "Prepared a director briefing from synthetic board pack notes, revenue signals, project risk and customer health movements."
  },
  {
    id: "growth",
    name: "Growth & Revenue Agent",
    insight: "Government pipeline is up 40%, but conversion has fallen 15% over 60 days.",
    severity: "Amber",
    updated: "08:22 AEST",
    systems: "HubSpot, Xero, board forecast",
    detail: "Identified demand growth in Canberra with reduced stage conversion in late-stage government opportunities."
  },
  {
    id: "customer",
    name: "Customer Health Agent",
    insight: "Three strategic accounts show declining platform usage and increased support activity.",
    severity: "Red",
    updated: "08:18 AEST",
    systems: "Zendesk, HubSpot, QBR notes",
    detail: "Matched support ticket trends with slower sponsor engagement and expansion revenue dependency."
  },
  {
    id: "delivery",
    name: "Delivery Risk Agent",
    insight: "Two customer projects are likely to miss delivery milestones within six weeks.",
    severity: "Red",
    updated: "08:10 AEST",
    systems: "Jira, Azure DevOps, Employment Hero",
    detail: "Detected projected effort overruns, role scarcity and backlog volatility across active programmes."
  },
  {
    id: "market",
    name: "AI Market Intelligence Agent",
    insight: "A competitor has launched an AI agent platform targeting financial services.",
    severity: "Amber",
    updated: "07:55 AEST",
    systems: "Market intelligence feed, SharePoint",
    detail: "Monitors competitor positioning, regulatory movements, funding announcements and sector demand signals."
  },
  {
    id: "ma",
    name: "M&A and Strategic Partnerships Agent",
    insight: "Five Australian AI consultancies match Simplyai's acquisition criteria.",
    severity: "Blue",
    updated: "07:42 AEST",
    systems: "Market intelligence feed, CRM notes, partner register",
    detail: "Shortlisted Canberra-based AI consultancies against capability, sector access and cultural fit criteria."
  }
];

const decisionOptions = [
  {
    id: "a",
    name: "Option A",
    title: "Maintain current structure",
    revenue: "+$1.2m",
    cost: "$0.2m",
    margin: "Neutral",
    delivery: "Medium",
    people: "Low disruption, slower focus",
    benefit: "2-3 quarters",
    confidence: "Medium",
    recommendation: "Use only if the board has low appetite for operating model change."
  },
  {
    id: "b",
    name: "Option B",
    title: "Create dedicated Government AI Growth Pod",
    revenue: "+$4.8m",
    cost: "$0.9m",
    margin: "+3 pts",
    delivery: "Medium-low",
    people: "Focused cross-functional pod",
    benefit: "1-2 quarters",
    confidence: "High",
    recommendation: "Recommended. Best balance of speed, control and evidence generation."
  },
  {
    id: "c",
    name: "Option C",
    title: "Acquire niche Canberra AI consultancy",
    revenue: "+$7.2m",
    cost: "$5.5m",
    margin: "-2 pts short term",
    delivery: "High",
    people: "Integration and retention risk",
    benefit: "3-4 quarters",
    confidence: "Medium",
    recommendation: "Keep as a second-stage option after organic conversion performance is measured."
  }
];

const evidence = [
  ["Revenue and pipeline evidence", "HubSpot", "2026-06-08", "Government pipeline up 40% over 60 days.", "Explains demand growth but conversion risk.", "What are the three biggest threats to our FY27 plan?"],
  ["Revenue and pipeline evidence", "HubSpot", "2026-06-08", "Late-stage government conversion down 15%.", "Supports recommendation for a conversion sprint.", "Where is our pipeline strongest?"],
  ["Financial evidence", "Xero", "2026-06-07", "Cash position $7.8m with 8.6 months runway.", "Confirms capacity to fund a two-quarter growth pod.", "What decision should the board make today?"],
  ["Delivery evidence", "Jira", "2026-06-08", "Project Aurora projected effort overrun of 24%.", "Links delivery risk to margin pressure.", "Which delivery risks could affect margin?"],
  ["Delivery evidence", "Azure DevOps", "2026-06-08", "Backlog volatility increased on customer automation programme.", "Signals scope movement requiring commercial review.", "Which delivery risks could affect margin?"],
  ["Customer evidence", "Zendesk", "2026-06-08", "Support tickets up 22% across three strategic accounts.", "Indicates declining health in expansion accounts.", "Which customers are most at risk?"],
  ["Customer evidence", "SharePoint", "2026-06-06", "QBR sponsor follow-up overdue for two strategic accounts.", "Shows executive engagement gap.", "Which customers are most at risk?"],
  ["People evidence", "Employment Hero", "2026-06-08", "Cloud and agentic AI squads operating at 86% utilisation.", "Capacity pressure may constrain conversion and delivery.", "What are the three biggest threats to our FY27 plan?"],
  ["Market evidence", "Market intelligence feed", "2026-06-08", "Competitor launched agent platform for financial services.", "Creates strategic threat and positioning question.", "What has changed since the last board pack?"],
  ["Market evidence", "Market intelligence feed", "2026-06-07", "Five Canberra AI consultancies match acquisition scan criteria.", "Supports M&A option but not immediate recommendation.", "What decision should the board make today?"],
  ["People evidence", "Employment Hero", "2026-06-05", "Agentic AI pillar lead transition remains open.", "Highlights leadership continuity risk.", "What has changed since the last board pack?"],
  ["Financial evidence", "Xero", "2026-06-07", "Delivery margin risk increased by 6 points.", "Connects project overruns to forecast quality.", "Which delivery risks could affect margin?"]
].map((item, index) => ({
  id: `ev-${index + 1}`,
  category: item[0],
  system: item[1],
  date: item[2],
  point: item[3],
  relevance: item[4],
  question: item[5]
}));

const actions = [
  {
    id: "act-1",
    action: "Assign executive sponsors to three at-risk strategic accounts.",
    owner: "CEO",
    due: "2026-06-21",
    priority: "High",
    status: "Open",
    linked: "Customer concentration risk",
    source: "Customer and delivery risk discussion"
  },
  {
    id: "act-2",
    action: "Prepare government conversion improvement plan.",
    owner: "Chief Growth Officer",
    due: "2026-06-18",
    priority: "High",
    status: "In progress",
    linked: "Government conversion opportunity",
    source: "Strategic threats discussion"
  },
  {
    id: "act-3",
    action: "Review delivery capacity for two high-risk projects.",
    owner: "COO",
    due: "2026-06-14",
    priority: "High",
    status: "Open",
    linked: "Delivery margin risk",
    source: "Delivery risk agent escalation"
  },
  {
    id: "act-4",
    action: "Develop business case for Government AI Growth Pod.",
    owner: "CFO",
    due: "2026-06-28",
    priority: "Medium",
    status: "Open",
    linked: "Public sector AI growth",
    source: "Decision simulator"
  },
  {
    id: "act-5",
    action: "Prepare acquisition criteria for Canberra AI consultancy scan.",
    owner: "Board Chair",
    due: "2026-07-05",
    priority: "Medium",
    status: "Open",
    linked: "M&A opportunity",
    source: "M&A agent briefing"
  }
];

const connections = [
  ["HubSpot", "Pipeline, accounts, opportunities, forecast commentary", "15 minutes", "Executive and board-read summaries", "Controlled", "Medium"],
  ["Xero", "Revenue, cash, invoices, margin", "Daily", "Board finance view", "Controlled", "Low"],
  ["Employment Hero", "People, leave, utilisation, capability", "Daily", "Aggregated workforce signals", "Controlled", "Medium"],
  ["Jira / Azure DevOps", "Delivery status, backlog, project health", "Hourly", "Project and portfolio view", "Controlled", "Medium"],
  ["Zendesk", "Customer support, ticket trends, customer sentiment", "Hourly", "Customer health view", "Controlled", "Medium"],
  ["SharePoint", "Board papers, policies, packs, strategic documents", "On document change", "Board-only document context", "Controlled", "Low"],
  ["Market feeds", "Competitor, regulation, funding, acquisition activity", "Daily", "Curated intelligence", "Reviewed", "Medium"]
];

const root = document.getElementById("screenRoot");
const nav = document.getElementById("mainNav");
const screenTitle = document.getElementById("screenTitle");
const screenKicker = document.getElementById("screenKicker");
const personaSelect = document.getElementById("personaSelect");
const personaLabel = document.getElementById("personaLabel");
const drawer = document.getElementById("sideDrawer");
const drawerContent = document.getElementById("drawerContent");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerClose = document.getElementById("drawerClose");

actions.forEach((action) => {
  state.actions[action.id] = action.status;
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function statusClass(value) {
  const normalised = String(value).toLowerCase();
  if (normalised.includes("red") || normalised.includes("high")) return "status-red";
  if (normalised.includes("amber") || normalised.includes("medium")) return "status-amber";
  if (normalised.includes("blue")) return "status-blue";
  return "status-green";
}

function pill(label, status = label) {
  return `<span class="pill ${statusClass(status)}"><span class="status-dot ${statusClass(status)}"></span>${escapeHtml(label)}</span>`;
}

function list(items, numbered = false) {
  const tag = numbered ? "ol" : "ul";
  return `<${tag} class="list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function metricCard(metric) {
  return `
    <article class="card metric-card">
      <div class="card-header">
        <span class="label">${escapeHtml(metric.label)}</span>
        ${pill(metric.status.toUpperCase(), metric.status)}
      </div>
      <strong class="value">${escapeHtml(metric.value)}</strong>
      <span class="detail">${escapeHtml(metric.detail)}</span>
    </article>
  `;
}

function renderNav() {
  nav.innerHTML = screens.map((screen) => `
    <button class="nav-button ${screen.id === state.screen ? "active" : ""}" data-screen="${screen.id}" type="button">
      <span class="nav-icon">${screen.icon}</span>
      <span>${screen.label}</span>
    </button>
  `).join("");
}

function setScreen(screenId) {
  state.screen = screenId;
  const screen = screens.find((item) => item.id === screenId);
  screenTitle.textContent = screen.label;
  screenKicker.textContent = screen.label;
  renderNav();
  renderScreen();
}

function renderScreen() {
  const renderers = {
    cockpit: renderCockpit,
    briefing: renderBriefing,
    meeting: renderMeeting,
    agents: renderAgents,
    simulator: renderSimulator,
    evidence: renderEvidence,
    actions: renderActions,
    connections: renderConnections
  };
  root.innerHTML = renderers[state.screen]();
}

function renderCockpit() {
  return `
    <section class="panel summary-card">
      <div class="panel-header">
        <div>
          <p class="eyebrow">AI-generated summary</p>
          <h3>Board attention signal</h3>
        </div>
        ${pill("High confidence", "green")}
      </div>
      <p>Simplyai is broadly on track against FY27 growth ambitions, but delivery capacity, government conversion rates and three strategic customer accounts require board attention within the next 30 days.</p>
    </section>

    <section class="grid four">
      ${metrics.map(metricCard).join("")}
    </section>

    <section class="grid two">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h3>Revenue, Pipeline and Confidence</h3>
            <p class="panel-subtitle">Synthetic indicators used to brief directors before the board meeting.</p>
          </div>
          ${pill("On watch", "amber")}
        </div>
        <div class="bars">
          ${chartRows.map(([label, value]) => `
            <div class="bar-row">
              <span><b>${escapeHtml(label)}</b><b>${value}%</b></span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(value, 100)}%"></div></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h3>Market Intelligence Alerts</h3>
            <p class="panel-subtitle">Curated board-level changes that may affect strategy or risk appetite.</p>
          </div>
          ${pill("3 alerts", "blue")}
        </div>
        <div class="feed">
          ${marketAlerts.map((alert) => `
            <article class="feed-item">
              <div class="row-between">
                <strong>${escapeHtml(alert.title)}</strong>
                ${pill(alert.status, alert.status)}
              </div>
              <p class="panel-subtitle">${escapeHtml(alert.detail)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>What changed since the last board meeting?</h3>
          <p class="panel-subtitle">Material movements detected across synthetic source systems.</p>
        </div>
        <button class="secondary-button" data-screen="meeting" type="button">Open live meeting</button>
      </div>
      ${list(changes)}
    </section>
  `;
}

function renderBriefing() {
  return `
    <section class="panel summary-card">
      <div class="panel-header">
        <div>
          <p class="eyebrow">Board Chief of Staff Agent</p>
          <h3>Personalised briefing for ${escapeHtml(state.persona)}</h3>
        </div>
        ${pill("Prepared today", "green")}
      </div>
      <p>This briefing prioritises director attention on the evidence most likely to affect FY27 growth, risk posture and strategic optionality.</p>
    </section>

    <section class="split-list">
      <div class="panel">
        <div class="panel-header"><h3>Top 5 Risks</h3>${pill("Board watch", "red")}</div>
        ${list(briefing.risks, true)}
      </div>
      <div class="panel">
        <div class="panel-header"><h3>Top 5 Opportunities</h3>${pill("Growth", "green")}</div>
        ${list(briefing.opportunities, true)}
      </div>
    </section>

    <section class="grid two">
      <div class="panel">
        <h3>Decisions Required Today</h3>
        ${list(briefing.decisions)}
      </div>
      <div class="panel">
        <h3>Questions Directors Should Ask</h3>
        ${list(briefing.questions)}
      </div>
      <div class="panel">
        <h3>Material Changes Since Last Board Pack</h3>
        ${list(briefing.changes)}
      </div>
      <div class="panel">
        <h3>Recommended Board Focus Areas</h3>
        ${list(briefing.focus)}
      </div>
    </section>
  `;
}

function renderMeeting() {
  const agendaData = meetingData[state.activeAgenda];
  const activeQuestion = agendaData.questions.find((item) => item.id === state.activeQuestion)
    || agendaData.questions[0];

  state.activeQuestion = activeQuestion.id;

  return `
    <section class="grid sidebar-layout">
      <aside class="panel">
        <div class="panel-header">
          <div>
            <h3>Board Agenda</h3>
            <p class="panel-subtitle">Live meeting mode</p>
          </div>
        </div>
        <div class="agenda-list">
          ${agenda.map((item) => `
            <button class="agenda-item ${item === state.activeAgenda ? "active" : ""}" data-agenda="${escapeHtml(item)}" type="button">${escapeHtml(item)}</button>
          `).join("")}
        </div>
      </aside>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3>Live Board Intelligence Feed</h3>
            <p class="panel-subtitle">Agenda focus: ${escapeHtml(state.activeAgenda)}</p>
          </div>
          ${pill("Real-time synthesis", "blue")}
        </div>
        <div class="feed">
          ${agendaData.feed.map((item) => `
            <article class="feed-item">
              <time>${escapeHtml(item.time)}</time>
              <strong>${escapeHtml(item.title)}</strong>
              <p class="panel-subtitle">${escapeHtml(item.detail)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <aside class="panel">
        <div class="panel-header">
          <div>
            <h3>Ask the Board Agent</h3>
            <p class="panel-subtitle">Suggested questions for directors.</p>
          </div>
        </div>
        <div class="question-stack">
          ${agendaData.questions.map((question) => `
            <button class="question-button ${question.id === state.activeQuestion ? "active" : ""}" data-question="${question.id}" type="button">${escapeHtml(question.text)}</button>
          `).join("")}
        </div>
        <div class="answer-box">
          <h4>Answer</h4>
          <p>${escapeHtml(activeQuestion.answer)}</p>
          <h4>Evidence summary</h4>
          ${list(activeQuestion.evidence)}
          <div class="meta-grid">
            <div class="meta-tile"><span>Sources</span>${escapeHtml(activeQuestion.sources)}</div>
            <div class="meta-tile"><span>Confidence</span>${escapeHtml(activeQuestion.confidence)}</div>
            <div class="meta-tile"><span>Assumptions</span>${escapeHtml(activeQuestion.assumptions)}</div>
            <div class="meta-tile"><span>Recommended board action</span>${escapeHtml(activeQuestion.action)}</div>
          </div>
        </div>
      </aside>
    </section>
  `;
}

function renderAgents() {
  return `
    <section class="grid three">
      ${agents.map((agent) => `
        <article class="card agent-card">
          <div class="card-header">
            <h3>${escapeHtml(agent.name)}</h3>
            ${pill("Active", "green")}
          </div>
          <p>${escapeHtml(agent.insight)}</p>
          <div class="meta-grid">
            <div class="meta-tile"><span>Severity</span>${escapeHtml(agent.severity)}</div>
            <div class="meta-tile"><span>Last updated</span>${escapeHtml(agent.updated)}</div>
            <div class="meta-tile"><span>Monitored systems</span>${escapeHtml(agent.systems)}</div>
            <div class="meta-tile"><span>Traceability</span>Evidence linked</div>
          </div>
          <div class="button-row">
            <button class="primary-button" data-agent="${agent.id}" type="button">Ask agent</button>
            <button class="secondary-button" data-agent-evidence="${agent.id}" type="button">View evidence</button>
          </div>
        </article>
      `).join("")}
    </section>
  `;
}

function renderSimulator() {
  const selected = decisionOptions.find((option) => option.id === state.selectedOption);
  return `
    <section class="panel summary-card">
      <div class="panel-header">
        <div>
          <p class="eyebrow">Board decision support</p>
          <h3>Should Simplyai establish a dedicated Government AI Growth Pod?</h3>
        </div>
        ${pill("Option B recommended", "green")}
      </div>
      <p>Create a dedicated Government AI Growth Pod for two quarters, with clear revenue, conversion and delivery metrics before considering acquisition.</p>
    </section>

    <section class="grid three">
      ${decisionOptions.map((option) => `
        <article class="card option-card ${option.id === state.selectedOption ? "selected" : ""}">
          <div class="card-header">
            <div>
              <p class="eyebrow">${escapeHtml(option.name)}</p>
              <h3>${escapeHtml(option.title)}</h3>
            </div>
            ${option.id === "b" ? pill("Recommended", "green") : pill(option.confidence, option.confidence)}
          </div>
          <div class="option-metrics">
            <div class="mini-metric"><span>Revenue impact</span><strong>${escapeHtml(option.revenue)}</strong></div>
            <div class="mini-metric"><span>Estimated cost</span><strong>${escapeHtml(option.cost)}</strong></div>
            <div class="mini-metric"><span>Margin impact</span><strong>${escapeHtml(option.margin)}</strong></div>
            <div class="mini-metric"><span>Delivery risk</span><strong>${escapeHtml(option.delivery)}</strong></div>
            <div class="mini-metric"><span>People impact</span><strong>${escapeHtml(option.people)}</strong></div>
            <div class="mini-metric"><span>Time to benefit</span><strong>${escapeHtml(option.benefit)}</strong></div>
          </div>
          <button class="secondary-button" data-option="${option.id}" type="button">Review option</button>
        </article>
      `).join("")}
    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>${escapeHtml(selected.name)} assessment</h3>
          <p class="panel-subtitle">${escapeHtml(selected.title)}</p>
        </div>
        ${pill(selected.confidence, selected.confidence)}
      </div>
      <div class="meta-grid">
        <div class="meta-tile"><span>Recommendation</span>${escapeHtml(selected.recommendation)}</div>
        <div class="meta-tile"><span>Board control</span>Monthly conversion, margin and capability metrics</div>
        <div class="meta-tile"><span>Key assumption</span>Public sector demand remains active through FY27 planning cycle</div>
        <div class="meta-tile"><span>Next step</span>Approve trial design and appoint accountable executive</div>
      </div>
    </section>
  `;
}

function renderEvidence() {
  const query = state.evidenceSearch.trim().toLowerCase();
  const filtered = evidence.filter((item) => {
    if (!query) return true;
    return Object.values(item).some((value) => String(value).toLowerCase().includes(query));
  });
  const grouped = filtered.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>Searchable Evidence Centre</h3>
          <p class="panel-subtitle">Source-backed intelligence for board questions and decisions.</p>
        </div>
        ${pill(`${filtered.length} evidence items`, "blue")}
      </div>
      <div class="search-row">
        <input id="evidenceSearch" value="${escapeHtml(state.evidenceSearch)}" placeholder="Search by source, date, data point or board question">
        <button class="secondary-button" data-clear-search type="button">Clear</button>
      </div>
    </section>

    ${filtered.length ? Object.keys(grouped).map((category) => `
      <section class="panel">
        <div class="panel-header"><h3>${escapeHtml(category)}</h3>${pill(`${grouped[category].length} items`, "blue")}</div>
        <div class="evidence-grid">
          ${grouped[category].map((item) => evidenceButton(item)).join("")}
        </div>
      </section>
    `).join("") : `<div class="empty-state">No evidence items match the current search.</div>`}
  `;
}

function evidenceButton(item) {
  return `
    <button class="evidence-item" data-evidence="${item.id}" type="button">
      <strong>${escapeHtml(item.point)}</strong>
      <span class="panel-subtitle">${escapeHtml(item.relevance)}</span>
      <span class="evidence-meta">
        ${pill(item.system, "blue")}
        ${pill(item.date, "green")}
      </span>
    </button>
  `;
}

function renderActions() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>Action Register</h3>
          <p class="panel-subtitle">Generated from the synthetic board meeting and editable for demo purposes.</p>
        </div>
        ${pill("5 actions", "blue")}
      </div>
    </section>
    <section class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Action</th>
            <th>Owner</th>
            <th>Due date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Linked risk or opportunity</th>
            <th>Source board discussion</th>
          </tr>
        </thead>
        <tbody>
          ${actions.map((action) => `
            <tr>
              <td>${escapeHtml(action.action)}</td>
              <td>${escapeHtml(action.owner)}</td>
              <td>${escapeHtml(action.due)}</td>
              <td>${pill(action.priority, action.priority)}</td>
              <td>
                <select class="status-select" data-action-status="${action.id}">
                  ${["Open", "In progress", "Closed"].map((status) => `<option ${state.actions[action.id] === status ? "selected" : ""}>${status}</option>`).join("")}
                </select>
              </td>
              <td>${escapeHtml(action.linked)}</td>
              <td>${escapeHtml(action.source)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>
  `;
}

function renderConnections() {
  return `
    <section class="grid three">
      ${connections.map(([system, category, cadence, access, governance, risk]) => `
        <article class="card connection-card">
          <div class="card-header">
            <h3>${escapeHtml(system)}</h3>
            ${pill(risk, risk)}
          </div>
          <p>${escapeHtml(category)}</p>
          <div class="meta-grid">
            <div class="meta-tile"><span>Refresh cadence</span>${escapeHtml(cadence)}</div>
            <div class="meta-tile"><span>Access level</span>${escapeHtml(access)}</div>
            <div class="meta-tile"><span>Governance status</span>${escapeHtml(governance)}</div>
            <div class="meta-tile"><span>Risk rating</span>${escapeHtml(risk)}</div>
          </div>
        </article>
      `).join("")}
    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>Governance Controls</h3>
          <p class="panel-subtitle">Board intelligence is source-backed, access-controlled and accountable to human decision makers.</p>
        </div>
        ${pill("No autonomous board decisions", "green")}
      </div>
      <div class="governance-grid">
        ${[
          "Role-based access",
          "Board-only data boundaries",
          "Source traceability",
          "Confidence scoring",
          "Human accountability",
          "Audit trail",
          "Hallucination controls",
          "No autonomous board decisions"
        ].map((item) => `<div class="governance-item">${escapeHtml(item)}</div>`).join("")}
      </div>
    </section>
  `;
}

function openDrawer(title, html) {
  drawerContent.innerHTML = `<p class="eyebrow">Detail</p><h2>${escapeHtml(title)}</h2>${html}`;
  drawerBackdrop.hidden = false;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.hidden = true;
}

function showAgent(agentId, mode) {
  const agent = agents.find((item) => item.id === agentId);
  const relatedEvidence = evidence.filter((item) =>
    agent.systems.split(",").some((system) => item.system.includes(system.trim().split(" ")[0]))
  ).slice(0, 3);

  openDrawer(agent.name, `
    <div class="drawer-card">
      <strong>Latest insight</strong>
      <p>${escapeHtml(agent.insight)}</p>
    </div>
    <div class="drawer-card">
      <strong>Agent status</strong>
      <p>Active. Severity ${escapeHtml(agent.severity)}. Last updated ${escapeHtml(agent.updated)}.</p>
    </div>
    <div class="drawer-card">
      <strong>Monitored systems</strong>
      <p>${escapeHtml(agent.systems)}</p>
    </div>
    <div class="drawer-card">
      <strong>${mode === "evidence" ? "Evidence trail" : "Board-level response"}</strong>
      <p>${escapeHtml(agent.detail)}</p>
      ${relatedEvidence.length ? `<div class="evidence-grid">${relatedEvidence.map(evidenceButton).join("")}</div>` : ""}
    </div>
  `);
}

function showEvidence(evidenceId) {
  const item = evidence.find((entry) => entry.id === evidenceId);
  if (!item) return;
  openDrawer(item.system, `
    <div class="drawer-card">
      <strong>Source system</strong>
      <p>${escapeHtml(item.system)}</p>
    </div>
    <div class="drawer-card">
      <strong>Date</strong>
      <p>${escapeHtml(item.date)}</p>
    </div>
    <div class="drawer-card">
      <strong>Data point</strong>
      <p>${escapeHtml(item.point)}</p>
    </div>
    <div class="drawer-card">
      <strong>Relevance</strong>
      <p>${escapeHtml(item.relevance)}</p>
    </div>
    <div class="drawer-card">
      <strong>Linked board question</strong>
      <p>${escapeHtml(item.question)}</p>
    </div>
  `);
}

function handleRootClick(event) {
  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    setScreen(screenButton.dataset.screen);
    return;
  }

  const questionButton = event.target.closest("[data-question]");
  if (questionButton) {
    state.activeQuestion = questionButton.dataset.question;
    renderScreen();
    return;
  }

  const agendaButton = event.target.closest("[data-agenda]");
  if (agendaButton) {
    state.activeAgenda = agendaButton.dataset.agenda;
    state.activeQuestion = meetingData[state.activeAgenda].questions[0].id;
    renderScreen();
    return;
  }

  const optionButton = event.target.closest("[data-option]");
  if (optionButton) {
    state.selectedOption = optionButton.dataset.option;
    renderScreen();
    return;
  }

  const agentButton = event.target.closest("[data-agent]");
  if (agentButton) {
    showAgent(agentButton.dataset.agent, "ask");
    return;
  }

  const agentEvidenceButton = event.target.closest("[data-agent-evidence]");
  if (agentEvidenceButton) {
    showAgent(agentEvidenceButton.dataset.agentEvidence, "evidence");
    return;
  }

  const evidenceButtonClick = event.target.closest("[data-evidence]");
  if (evidenceButtonClick) {
    showEvidence(evidenceButtonClick.dataset.evidence);
    return;
  }

  const clearSearchButton = event.target.closest("[data-clear-search]");
  if (clearSearchButton) {
    state.evidenceSearch = "";
    renderScreen();
  }
}

root.addEventListener("click", handleRootClick);
nav.addEventListener("click", handleRootClick);
drawerContent.addEventListener("click", handleRootClick);

root.addEventListener("input", (event) => {
  if (event.target.id === "evidenceSearch") {
    state.evidenceSearch = event.target.value;
    renderScreen();
    const input = document.getElementById("evidenceSearch");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
});

root.addEventListener("change", (event) => {
  if (event.target.matches("[data-action-status]")) {
    state.actions[event.target.dataset.actionStatus] = event.target.value;
  }
});

personaSelect.addEventListener("change", () => {
  state.persona = personaSelect.value;
  personaLabel.textContent = `${state.persona} view`;
  if (state.screen === "briefing") renderScreen();
});

drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});

renderNav();
renderScreen();

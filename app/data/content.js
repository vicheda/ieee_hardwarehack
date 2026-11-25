export const faq = [
  {
    q: "Who can join, and is it free?",
    a: "Northwestern students of any major or skill level. It’s free, and food and parts are provided.",
  },
  {
    q: "Do I need hardware experience?",
    a: "Some experience is helpful, but not required. We highly recommend joining as a team to learn from one another. We'll host a soldering workshop and office hours time for those who need it.",
  },
  {
    q: "Can I join without a team?",
    a: "Yes. We’ll help you find one at kickoff. Unless you'd like to work solo, which is also fine.",
  },
  {
    q: "What should I bring?",
    a: "Laptop, charger, student ID, and any parts or tools you love.",
  },
];

export const timeline = [
  {
    day: "Sat, Jan 16",
    events: [
      { time: "8:00 AM – 9:00 AM", activity: "Check in (breakfast will not be provided)" },
      { time: "9:00 AM – 9:30 AM", activity: "Opening, rules, tracks reveal" },
      { time: "9:30 AM – 11:00 AM", activity: "Team formation & soldering/safety workshop" },
      { time: "11:00 AM", activity: "Pick up parts at Mechatronics Lab & Start hacking" },
      { time: "12:00 PM", activity: "Lunch" },
      { time: "2:00 PM – 3:00 PM", activity: "Office hours available (optional)" },
      {
        time: "11:00 PM",
        activity: "Hacking ends",
        note: "Deadline to submit your projects",
      },
      { time: "12:00 AM", activity: "Deadline to return parts to Mechatronics Lab" },
    ],
  },
  {
    day: "Sun, Jan 17",
    events: [
      { time: "9:00 AM", activity: "Coffee & Bagels" },
      { time: "9:30 AM", activity: "Welcome to judges" },
      { time: "10:00 AM", activity: "Demo expo & judging" },// (each team gets 8 minutes for presentation & feedback, 2 minutes transition)
      { time: "", activity: "Award & Closing" },
    ],
  },
];

// boolean to show tracks on the about page
export const showTracks = false;

export const tracks = [
  {
    title: "Wearables",
    description:
      "Create wearable devices that enhance everyday experiences, track activities, or introduce new ways to interact with the world",
  },
  {
    title: "Accessibility",
    description:
      "Build innovative tools that improve accessibility, support independence, and make everyday tasks more inclusive",
  },
  {
    title: "Sustainability",
    description:
      "Innovate for a greener future. Create solutions that reduce waste, conserve resources, or promote sustainable living",
  },
  {
    title: "Smart Homes & IoT",
    description:
      "Make everyday spaces smarter. Build connected devices that automate tasks, or improve comfort and safety in everyday environments",
  },
  {
    title: "Education & Creative Interactive Technology",
    description:
      "Make learning and creativity come alive! Build interactive educational tools, or fun technologies that inspire curiosity and engagement",
  },
];

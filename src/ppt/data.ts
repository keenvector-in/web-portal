import type { Agent } from "./demos";

// Example businesses for the /ppt deck. The agent answers only from `details`, which visitors edit.
export type Channel = "WhatsApp" | "Instagram" | "Website chat" | "Email";
export type Trade = { id: string; label: string; name: string; asked: string; answered: string; threads: { who: string; ch: Channel; t: string }[]; agent: Agent };

const threads = (a: string, b: string, c: string, d: string, e: string, f: string): Trade["threads"] => [
  { who: "Priya S.", ch: "WhatsApp", t: a },
  { who: "Rohan M.", ch: "Instagram", t: b },
  { who: "Website visitor", ch: "Website chat", t: c },
  { who: "Anita Desai", ch: "Email", t: d },
  { who: "Imran K.", ch: "WhatsApp", t: e },
  { who: "Meera J.", ch: "Instagram", t: f },
];

export const TRADES: Trade[] = [
  {
    id: "clinic", label: "Clinic", name: "Sunrise Dental Clinic", asked: "Are you open on Sunday?", answered: "Yes, Sunday 10 am to 1 pm. Shall the clinic call you to book?",
    threads: threads("Can I get an appointment tomorrow?", "How much is teeth cleaning?", "Are you open on Sunday?", "Please send my last invoice", "Do you see children?", "Is there parking nearby?"),
    agent: {
      details: [
        { id: "hours", label: "Opening hours", value: "Mon to Sat 10 am to 8 pm, Sunday 10 am to 1 pm" },
        { id: "price", label: "Consultation fee", value: "₹500" },
        { id: "place", label: "Address", value: "2nd floor, Lake View Road" },
        { id: "book", label: "How to book", value: "Share your number and the clinic calls you back" },
      ],
      asks: [
        { q: "When are you open?", k: /open|time|timing|hour|sunday|close/i, a: (d) => `We are open ${d.hours}.` },
        { q: "What is the fee?", k: /fee|price|cost|charge|how much/i, a: (d) => `The consultation fee is ${d.price}. ${d.book}.` },
        { q: "Where are you?", k: /where|address|location|reach/i, a: (d) => `You will find us at ${d.place}. We are open ${d.hours}.` },
        { q: "How do I book?", k: /book|appointment|visit/i, a: (d) => `${d.book}.` },
      ],
    },
  },
  {
    id: "brand", label: "Online brand", name: "Kavya Organics", asked: "Do you ship to Indore?", answered: "Yes, it takes 3 to 5 days. Want the link to the 1 L oil?",
    threads: threads("Is cash on delivery available?", "Price of the 1 L oil?", "Do you ship to Indore?", "Bulk order for our office", "When will you restock?", "Is it cold-pressed?"),
    agent: {
      details: [
        { id: "price", label: "Price", value: "₹449 for 1 L, ₹2,099 for 5 L" },
        { id: "ship", label: "Delivery", value: "all over India in 3 to 5 days" },
        { id: "pay", label: "Payment", value: "UPI, cards and cash on delivery" },
        { id: "ret", label: "Returns", value: "within 7 days if the seal is not broken" },
      ],
      asks: [
        { q: "What is the price?", k: /price|cost|rate|how much/i, a: (d) => `It is ${d.price}. We deliver ${d.ship}.` },
        { q: "Do you deliver to my city?", k: /deliver|ship|city|days/i, a: (d) => `We deliver ${d.ship}.` },
        { q: "Can I pay cash?", k: /pay|cash|cod|upi|card/i, a: (d) => `You can pay by ${d.pay}.` },
        { q: "Can I return it?", k: /return|refund|exchange/i, a: (d) => `Yes, ${d.ret}.` },
      ],
    },
  },
  {
    id: "coaching", label: "Coaching", name: "Apex Coaching", asked: "When does the weekend batch start?", answered: "It starts on 6 January. Shall I send the fees?",
    threads: threads("What are the fees for class 11?", "Is there a demo class?", "When does the weekend batch start?", "Request for study material", "Do you have a hostel?", "Which exams do you cover?"),
    agent: {
      details: [
        { id: "batch", label: "Next batch", value: "6 January, Saturday and Sunday mornings" },
        { id: "price", label: "Fees", value: "₹18,000 for the full course" },
        { id: "demo", label: "Demo class", value: "free, every Friday at 5 pm" },
        { id: "exams", label: "Courses", value: "JEE, NEET and class 11 to 12 science" },
      ],
      asks: [
        { q: "When is the next batch?", k: /batch|start|when|date/i, a: (d) => `The next batch is ${d.batch}.` },
        { q: "What are the fees?", k: /fee|price|cost|how much/i, a: (d) => `The fee is ${d.price}. The demo class is ${d.demo}.` },
        { q: "Is there a demo class?", k: /demo|trial|free/i, a: (d) => `Yes. The demo class is ${d.demo}.` },
        { q: "What do you teach?", k: /teach|course|exam|subject|class/i, a: (d) => `We teach ${d.exams}.` },
      ],
    },
  },
  {
    id: "realty", label: "Real estate", name: "Urban Nest Realty", asked: "Is the 2BHK in Wakad still available?", answered: "It is. Would Saturday at 11 suit you for a site visit?",
    threads: threads("Can I visit on Saturday?", "What is the price of the 2BHK?", "Is the Wakad flat still available?", "Please share the floor plan", "Is a home loan possible?", "Any 3BHK in the area?"),
    agent: {
      details: [
        { id: "homes", label: "Homes available", value: "2BHK in Wakad and 3BHK in Baner" },
        { id: "price", label: "Starting price", value: "₹78 lakh" },
        { id: "visit", label: "Site visits", value: "Saturday and Sunday, 11 am to 5 pm" },
        { id: "loan", label: "Home loan", value: "our team helps you with the bank papers" },
      ],
      asks: [
        { q: "What is available?", k: /available|bhk|flat|home|house/i, a: (d) => `We have ${d.homes}, from ${d.price}.` },
        { q: "What is the price?", k: /price|cost|budget|how much/i, a: (d) => `Prices start at ${d.price}.` },
        { q: "Can I visit?", k: /visit|see|site/i, a: (d) => `Yes. Site visits are on ${d.visit}. Which time suits you?` },
        { q: "Can I get a loan?", k: /loan|emi|bank/i, a: (d) => `Yes, ${d.loan}.` },
      ],
    },
  },
  {
    id: "shop", label: "Local shop", name: "Mehta Electricals", asked: "Do you deliver on Sunday?", answered: "Yes, Sunday 9 am to 1 pm. Shall I note a slot for you?",
    threads: threads("Do you repair fans?", "Price of a 20 W LED panel?", "Do you deliver on Sunday?", "Quote for 20 LED panels", "Is the shop open now?", "Do you have smart switches?"),
    agent: {
      details: [
        { id: "hours", label: "Shop hours", value: "every day, 9 am to 9 pm" },
        { id: "ship", label: "Delivery", value: "free within 5 km, same day" },
        { id: "price", label: "LED panel, 20 W", value: "₹650 each" },
        { id: "fix", label: "Repairs", value: "fans, mixers and geysers, ready in 2 days" },
      ],
      asks: [
        { q: "Are you open now?", k: /open|time|hour|close|sunday/i, a: (d) => `We are open ${d.hours}.` },
        { q: "Do you deliver?", k: /deliver|home|ship/i, a: (d) => `Yes. Delivery is ${d.ship}.` },
        { q: "LED panel price?", k: /price|led|panel|cost|how much/i, a: (d) => `A 20 W LED panel is ${d.price}. Delivery is ${d.ship}.` },
        { q: "Do you do repairs?", k: /repair|fix|service|broken/i, a: (d) => `Yes. We repair ${d.fix}.` },
      ],
    },
  },
];

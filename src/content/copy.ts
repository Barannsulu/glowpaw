import { policies, product, site } from "@/config/product";

const { specs } = product;

export const steps = [
  { n: "01", title: "Charge", body: `Plug into any ${specs.chargePort} cable. ${specs.chargeTime} to full, per the manufacturer.` },
  { n: "02", title: "Clip on", body: "Snap it to your dog's collar or harness (sold separately)." },
  { n: "03", title: "Light up", body: "Press the button, pick a mode, head out." },
];

export const modes = [
  { key: "constant", name: specs.lightModes[0], hint: "Steady glow" },
  { key: "fast", name: specs.lightModes[1], hint: "Quick pulse" },
  { key: "slow", name: specs.lightModes[2], hint: "Gentle blink" },
] as const;

export const moments = [
  { time: "5:12 PM", title: "Winter's early dark", body: "The sun clocks out before you do. The walk still happens.", photo: "/products/walk-blue.webp" },
  { time: "9:30 PM", title: "Glow in, chill out", body: "Even on the floor at home, you always know where the leash is.", photo: "/products/lab-red.webp" },
  { time: "10:47 PM", title: "The last walk of the night", body: "One more lap of the block — easy to see, easy to spot.", photo: "/products/dog-green.webp" },
];

export const faqs = [
  {
    q: "Is a collar included?",
    a: "No. GlowPaw is a leash only. Some photos show dogs wearing a light-up collar — that collar is not included. The leash clips onto your dog's existing collar or harness.",
  },
  {
    q: "How do I charge it?",
    a: `The leash has a built-in rechargeable battery with a ${specs.chargePort} port. The manufacturer rates a full charge at ${specs.chargeTime.toLowerCase()} and up to ${specs.runTime.replace("Up to ", "")} of light.`,
  },
  {
    q: "What light modes does it have?",
    a: `${specs.lightModes.length} modes: ${specs.lightModes.join(", ").toLowerCase()}. Press the button on the leash to switch on and cycle through them.`,
  },
  {
    q: "Can I use it during the day?",
    a: "Absolutely. With the light off it works as a regular everyday leash.",
  },
  {
    q: "Which colors are available?",
    a: `${product.variants.length} colors: ${product.variants.map((v) => v.name).join(", ")}.`,
  },
  {
    q: "Where do you ship?",
    a: `We ship to addresses in ${site.shipsTo}, and shipping is free. Orders ship within ${policies.shipping.processing} and usually arrive ${policies.shipping.transit} after that. See our Shipping Policy for details.`,
  },
  {
    q: "What if it's not right for us?",
    a: `You can return it within ${policies.returns.days} days of delivery. See our Return & Refund Policy for how it works.`,
  },
  {
    q: "How can I reach you?",
    a: `Email us at ${site.contactEmail} and we'll get back to you.`,
  },
];

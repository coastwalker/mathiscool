/**
 * Missed problems strictly from "Math Is Cool - Practice Test 4th Grade"
 * Included problems ONLY: #7, #10, #12, #14, #17, #20
 */

function cleanNumberText(raw) {
  return raw
    .trim()
    .toLowerCase()
    .replaceAll(",", "")
    .replace(/\s+/g, " ");
}

function parseNumericPrefix(raw, allowedSuffixes = []) {
  const cleaned = cleanNumberText(raw);
  if (!cleaned) return { ok: false, empty: true };

  let text = cleaned;
  for (const suffix of allowedSuffixes) {
    const escaped = suffix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\s*${escaped}$`, "i");
    if (regex.test(text)) {
      text = text.replace(regex, "").trim();
      break;
    }
  }

  if (/^[+-]?\d+(\.\d+)?$/.test(text)) {
    return { ok: true, value: Number(text), raw: cleaned };
  }
  return { ok: false, empty: false, raw: cleaned };
}

export const PROBLEMS = [
  {
    id: "q7",
    testNumber: 7,
    title: "Triangle Area",
    topic: "Geometry",
    inputMode: "decimal",
    placeholder: "e.g. 12.5",
    formatHint: "Enter a decimal to the nearest tenth.",
    prompt:
      "A triangle has a base of 9 and a height of 15. What is the area of the triangle, as a decimal to the nearest tenth?",
    diagram: {
      caption: "Triangle with base 9 and height 15",
      svg: `
        <svg role="img" viewBox="0 0 360 192" width="340" height="182" aria-labelledby="svg-q7-title">
          <title id="svg-q7-title">A triangle with a horizontal base of length 9 and a vertical dashed height line of length 15 meeting the base at a right angle.</title>
          <polygon points="38,158 322,158 140,24" fill="#e0e7ff" stroke="#2f5bea" stroke-width="3" stroke-linejoin="round"/>
          <line x1="140" y1="24" x2="140" y2="158" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 5"/>
          <polyline points="140,144 154,144 154,158" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <text x="180" y="182" text-anchor="middle" font-size="16" font-weight="800" fill="#182230">base = 9</text>
          <text x="154" y="122" font-size="15" font-weight="800" fill="#b45309">height = 15</text>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — Area Formula",
        text: "A triangle is half of a rectangle! Use the formula: Area = (base × height) ÷ 2.",
      },
      {
        label: "Hint 2 — Multiply Carefully",
        text: "First multiply 9 × 15. Break it into two friendly parts: (9 × 10) + (9 × 5) = 90 + 45.",
      },
      {
        label: "Hint 3 — Divide by 2",
        text: "9 × 15 = 135. Now take half of 135! Since 135 is odd, half of 134 is 67 and half of the extra 1 is 0.5.",
      },
    ],
    grade(rawInput) {
      const cleaned = cleanNumberText(rawInput);
      if (cleaned === "67 1/2" || cleaned === "135/2") {
        return {
          correct: false,
          message:
            "You found the exact right value! The question asks for a decimal to the nearest tenth — convert 1/2 to a decimal.",
        };
      }
      const parsed = parseNumericPrefix(rawInput, ["square units", "sq units", "units"]);
      if (parsed.ok && Math.abs(parsed.value - 67.5) < 1e-9) {
        return {
          correct: true,
          message: "Spot on! (9 × 15) ÷ 2 = 135 ÷ 2 = 67.5.",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 135) < 1e-9) {
        return {
          correct: false,
          message:
            "135 is base × height (a full rectangle!). Remember a triangle is HALF of that — divide by 2.",
        };
      }
      if (parsed.ok && (Math.abs(parsed.value - 66.5) < 1e-9 || Math.abs(parsed.value - 68.5) < 1e-9 || Math.abs(parsed.value - 67) < 1e-9)) {
        return {
          correct: false,
          message:
            "Super close! Double-check 9 × 15 (= 135) and then carefully divide 135 by 2.",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Try multiplying base × height first, then dividing by 2. Open a hint if you want a nudge!",
      };
    },
    finalAnswerDisplay: "67.5",
    steps: [
      {
        title: "Write the area formula for a triangle",
        body: "Area = (1/2) × base × height, which is the same as (base × height) ÷ 2.",
      },
      {
        title: "Multiply base × height",
        body: "Break 9 × 15 apart so it's easy to check: 9 × 10 = 90 and 9 × 5 = 45. Adding them gives 90 + 45 = 135.",
      },
      {
        title: "Divide 135 by 2",
        body: "Split 135 into 134 + 1. Half of 134 is 67, and half of 1 is 0.5.",
      },
      {
        title: "Put it together as a decimal",
        body: "67 + 0.5 = 67.5, which is already rounded to the nearest tenth!",
      },
    ],
  },

  {
    id: "q10",
    testNumber: 10,
    title: "One-Mile Race",
    topic: "Rate & Time",
    inputMode: "decimal",
    placeholder: "e.g. 30",
    formatHint: "Enter the number of seconds.",
    prompt:
      "Akaash can run one mile at a steady rate of 10 miles per hour, while Virun can run one mile at a steady rate of 9 miles per hour. If they both run one mile, starting at the same time, how many seconds after Akaash finishes will Virun finish?",
    diagram: {
      caption: "Both runners cover 1 mile at different steady speeds",
      svg: `
        <svg role="img" viewBox="0 0 420 155" width="400" height="148" aria-labelledby="svg-q10-title">
          <title id="svg-q10-title">Two-lane 1-mile running track comparing Akaash at 10 miles per hour and Virun at 9 miles per hour from start to finish.</title>
          <rect x="20" y="18" width="380" height="46" rx="12" fill="#e8efff" stroke="#2f5bea" stroke-width="2"/>
          <rect x="20" y="80" width="380" height="46" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <line x1="370" y1="12" x2="370" y2="134" stroke="#182230" stroke-width="3" stroke-dasharray="5 4"/>
          <text x="36" y="46" font-size="15" font-weight="800" fill="#1e3a8a">Akaash · 10 mph</text>
          <circle cx="352" cy="41" r="11" fill="#2f5bea"/>
          <text x="352" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">A</text>
          <text x="36" y="108" font-size="15" font-weight="800" fill="#92400e">Virun · 9 mph</text>
          <circle cx="315" cy="103" r="11" fill="#d97706"/>
          <text x="315" y="107" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">V</text>
          <text x="24" y="148" font-size="13" font-weight="700" fill="#475467">Start (0 mi)</text>
          <text x="370" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Finish (1 mi)</text>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — Seconds in One Hour",
        text: "Since the answer asks for seconds, convert 1 hour to seconds: 1 hour = 60 minutes × 60 seconds = 3,600 seconds.",
      },
      {
        label: "Hint 2 — Find Each Runner's Time for 1 Mile",
        text: "Akaash runs 10 miles in 3,600 seconds, so 1 mile takes him 3,600 ÷ 10 seconds. Virun runs 9 miles in 3,600 seconds, so 1 mile takes him 3,600 ÷ 9 seconds.",
      },
      {
        label: "Hint 3 — Subtract Their Times",
        text: "Akaash finishes in 360 seconds, and Virun finishes in 400 seconds. Subtract to find how many seconds later Virun crosses the finish line!",
      },
    ],
    grade(rawInput) {
      const parsed = parseNumericPrefix(rawInput, ["seconds", "second", "secs", "sec", "s"]);
      if (parsed.ok && Math.abs(parsed.value - 40) < 1e-9) {
        return {
          correct: true,
          message: "Awesome! Akaash takes 360 seconds and Virun takes 400 seconds — 40 seconds apart.",
        };
      }
      if (parsed.ok && (Math.abs(parsed.value - 0.1) < 1e-9 || Math.abs(parsed.value - 1) < 1e-9)) {
        return {
          correct: false,
          message:
            "Careful — don't subtract the speeds (10 − 9) or stop at 1/10 of an hour! Convert 1 hour to 3,600 seconds and find how many seconds each runner needs for 1 mile.",
        };
      }
      if (parsed.ok && (Math.abs(parsed.value - 360) < 1e-9 || Math.abs(parsed.value - 400) < 1e-9)) {
        return {
          correct: false,
          message:
            "Great work finding one runner's time in seconds! Now find the other runner's time and subtract to get the difference.",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Find how many seconds each runner takes to run 1 mile (remember: 1 hour = 3,600 seconds), then subtract.",
      };
    },
    finalAnswerDisplay: "40 seconds",
    steps: [
      {
        title: "Convert 1 hour into seconds",
        body: "There are 60 minutes in 1 hour and 60 seconds in 1 minute, so 1 hour = 60 × 60 = 3,600 seconds.",
      },
      {
        title: "Find Akaash's time for 1 mile",
        body: "At 10 miles per hour, Akaash runs 10 miles in 3,600 seconds. For 1 mile: 3,600 ÷ 10 = 360 seconds (6 minutes).",
      },
      {
        title: "Find Virun's time for 1 mile",
        body: "At 9 miles per hour, Virun runs 9 miles in 3,600 seconds. For 1 mile: 3,600 ÷ 9 = 400 seconds (6 minutes 40 seconds).",
      },
      {
        title: "Find how many seconds later Virun finishes",
        body: "Subtract Akaash's time from Virun's time: 400 − 360 = 40 seconds.",
      },
    ],
  },

  {
    id: "q12",
    testNumber: 12,
    title: "Three Dice Parity",
    topic: "Probability",
    inputMode: "decimal",
    placeholder: "e.g. 25%",
    formatHint: "Enter a percent (with or without the % sign).",
    prompt:
      "If three 6-sided dice are rolled, what is the probability in percent that either all three numbers are odd or all three numbers are even?",
    diagram: {
      caption: "Each die has 3 odd faces (1, 3, 5) and 3 even faces (2, 4, 6)",
      svg: `
        <svg role="img" viewBox="0 0 380 120" width="360" height="114" aria-labelledby="svg-q12-title">
          <title id="svg-q12-title">Three 6-sided dice, each with half odd faces (1, 3, 5) and half even faces (2, 4, 6).</title>
          <g transform="translate(36, 16)">
            <rect x="0" y="0" width="76" height="76" rx="16" fill="#ffffff" stroke="#2f5bea" stroke-width="3"/>
            <circle cx="22" cy="22" r="5.5" fill="#2f5bea"/>
            <circle cx="38" cy="38" r="5.5" fill="#2f5bea"/>
            <circle cx="54" cy="54" r="5.5" fill="#2f5bea"/>
            <text x="38" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#475467">Die 1</text>
          </g>
          <g transform="translate(152, 16)">
            <rect x="0" y="0" width="76" height="76" rx="16" fill="#ffffff" stroke="#2f5bea" stroke-width="3"/>
            <circle cx="22" cy="22" r="5.5" fill="#d97706"/>
            <circle cx="54" cy="22" r="5.5" fill="#d97706"/>
            <circle cx="22" cy="54" r="5.5" fill="#d97706"/>
            <circle cx="54" cy="54" r="5.5" fill="#d97706"/>
            <text x="38" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#475467">Die 2</text>
          </g>
          <g transform="translate(268, 16)">
            <rect x="0" y="0" width="76" height="76" rx="16" fill="#ffffff" stroke="#2f5bea" stroke-width="3"/>
            <circle cx="22" cy="22" r="5.5" fill="#15803d"/>
            <circle cx="54" cy="22" r="5.5" fill="#15803d"/>
            <circle cx="38" cy="38" r="5.5" fill="#15803d"/>
            <circle cx="22" cy="54" r="5.5" fill="#15803d"/>
            <circle cx="54" cy="54" r="5.5" fill="#15803d"/>
            <text x="38" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#475467">Die 3</text>
          </g>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — One Die at a Time",
        text: "On each 6-sided die, 3 numbers are Odd (1, 3, 5) and 3 are Even (2, 4, 6). So Odd (O) and Even (E) are equally likely: 1/2 each.",
      },
      {
        label: "Hint 2 — List All 8 Odd/Even Patterns",
        text: "For 3 dice, there are 2 × 2 × 2 = 8 equally likely patterns: OOO, OOE, OEO, OEE, EOO, EOE, EEO, EEE.",
      },
      {
        label: "Hint 3 — Count Winning Patterns",
        text: "Out of those 8 patterns, only 2 match the rule (OOO and EEE). Turn 2/8 into a percent!",
      },
    ],
    grade(rawInput) {
      const cleaned = cleanNumberText(rawInput);
      if (cleaned === "1/4" || cleaned === "2/8" || cleaned === "0.25" || cleaned === ".25") {
        return {
          correct: false,
          message:
            "You found the exact right probability! The question asks for it IN PERCENT (out of 100%).",
        };
      }
      const parsed = parseNumericPrefix(rawInput, ["%", "percent", "pct"]);
      if (parsed.ok && Math.abs(parsed.value - 25) < 1e-9) {
        return {
          correct: true,
          message: "Nailed it! 2 out of 8 equally likely Odd/Even patterns is 1/4 = 25%.",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 50) < 1e-9) {
        return {
          correct: false,
          message:
            "Careful! With 3 dice, most rolls are a mix of odds and evens (like O-O-E or E-O-E). Try listing all 8 Odd/Even combinations!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 12.5) < 1e-9) {
        return {
          correct: false,
          message:
            "12.5% (1/8) is the chance of ALL odd by itself! Remember the question says EITHER all odd OR all even — add both together.",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Think of each die as Odd (O) or Even (E). How many total 3-letter patterns can you make?",
      };
    },
    finalAnswerDisplay: "25%",
    steps: [
      {
        title: "Find the chance on one die",
        body: "Each 6-sided die has 3 odd faces (1, 3, 5) and 3 even faces (2, 4, 6), so Odd (O) and Even (E) each happen half the time (1/2).",
      },
      {
        title: "Count all equally likely Odd/Even patterns for 3 dice",
        body: "Each of the 3 dice has 2 choices (O or E), so there are 2 × 2 × 2 = 8 equally likely patterns: OOO, OOE, OEO, OEE, EOO, EOE, EEO, and EEE.",
      },
      {
        title: "Pick the patterns that work",
        body: "Only OOO (all three odd) and EEE (all three even) satisfy the question — that's 2 out of 8 patterns.",
      },
      {
        title: "Convert the fraction to a percent",
        body: "2/8 simplifies to 1/4, and 1/4 = 25%.",
      },
    ],
  },

  {
    id: "q14",
    testNumber: 14,
    title: "Prime Factors of 2024",
    topic: "Number Theory",
    inputMode: "numeric",
    placeholder: "e.g. 4",
    formatHint: "Enter a whole number.",
    prompt: "How many distinct (different) prime factors does the number 2024 have?",
    diagram: {
      caption: "Build a factor tree from 2024 down to prime numbers",
      svg: `
        <svg role="img" viewBox="0 0 360 155" width="340" height="148" aria-labelledby="svg-q14-title">
          <title id="svg-q14-title">Start of a factor tree with 2024 at the top branching downward to question marks.</title>
          <line x1="180" y1="44" x2="115" y2="96" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="180" y1="44" x2="245" y2="96" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="132" y="14" width="96" height="40" rx="20" fill="#2f5bea"/>
          <text x="180" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">2024</text>
          <circle cx="115" cy="112" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <text x="115" y="118" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">?</text>
          <circle cx="245" cy="112" r="24" fill="#e8efff" stroke="#2f5bea" stroke-width="2.5"/>
          <text x="245" y="118" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">?</text>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — Divide Out All the 2s",
        text: "2024 is even! Keep dividing by 2: 2024 ÷ 2 = 1012, 1012 ÷ 2 = 506, and 506 ÷ 2 = 253.",
      },
      {
        label: "Hint 2 — Check if 253 Splits Further",
        text: "253 is odd — test dividing it by small primes (3, 5, 7, 11...). Try 11! Notice how 2 + 3 = 5 (the middle digit), a classic sign of a multiple of 11!",
      },
      {
        label: "Hint 3 — Remember What 'Distinct' Means",
        text: "253 = 11 × 23 (both prime!), so 2024 = 2 × 2 × 2 × 11 × 23. 'Distinct' means DIFFERENT prime numbers — only count 2 once!",
      },
    ],
    grade(rawInput) {
      const cleaned = cleanNumberText(rawInput);
      if (cleaned === "three") {
        return {
          correct: true,
          message: "Correct! The 3 distinct prime factors of 2024 are 2, 11, and 23.",
        };
      }
      if (/^2\s+11\s+23$/.test(cleaned) || cleaned === "2 11 and 23") {
        return {
          correct: false,
          message:
            "You found the exact right prime factors (2, 11, and 23)! The question asks HOW MANY distinct prime factors — enter that count!",
        };
      }
      const parsed = parseNumericPrefix(rawInput, ["distinct prime factors", "prime factors", "factors", "primes"]);
      if (parsed.ok && Math.abs(parsed.value - 3) < 1e-9) {
        return {
          correct: true,
          message: "Correct! 2024 = 2³ × 11 × 23, which has 3 distinct prime factors (2, 11, and 23).",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 5) < 1e-9) {
        return {
          correct: false,
          message:
            "Aha! You counted all 5 prime factors (2, 2, 2, 11, 23). The question asks for DISTINCT (different) prime factors — count 2 only once!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 2) < 1e-9) {
        return {
          correct: false,
          message:
            "Don't stop too early! After dividing out the 2s you get 253 — check if 253 can be divided by 11!",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Break 2024 all the way down into prime numbers, then count how many DIFFERENT primes appear.",
      };
    },
    finalAnswerDisplay: "3 (the distinct primes are 2, 11, and 23)",
    steps: [
      {
        title: "Keep dividing by 2 until you hit an odd number",
        body: "2024 ÷ 2 = 1012 → 1012 ÷ 2 = 506 → 506 ÷ 2 = 253. That gives three 2s (2 × 2 × 2 = 8).",
      },
      {
        title: "Factor 253 into primes",
        body: "Test small primes: 3 doesn't go into 253 (2+5+3=10), 5 doesn't, 7 doesn't (7×36=252). Try 11: 253 ÷ 11 = 23! Both 11 and 23 are prime.",
      },
      {
        title: "Write the complete prime factorization",
        body: "2024 = 2 × 2 × 2 × 11 × 23 = 2³ × 11 × 23.",
      },
      {
        title: "Count only the distinct (different) primes",
        body: "The different prime factors are 2, 11, and 23 — so there are 3 distinct prime factors.",
      },
    ],
  },

  {
    id: "q17",
    testNumber: 17,
    title: "St. Patrick's Meadow Clovers",
    topic: "Units & Area Scaling",
    inputMode: "numeric",
    placeholder: "e.g. 1200",
    formatHint: "Enter a whole number of 4-leaf clovers.",
    prompt:
      "Millions of clovers are spread evenly across St. Patrick's Meadow where 1/12 of the clovers have 4 leaves while the rest of the clovers have 3 leaves. Larry the Leprechaun counts a total of 156 clovers inside a 6 inch by 6 inch square of meadow. How many 4-leaf clovers would he expect to find in an 8 foot by 8 foot square of meadow?",
    diagram: {
      caption: "Notice the units! The small square is in inches and the big square is in feet.",
      svg: `
        <svg role="img" viewBox="0 0 420 170" width="400" height="162" aria-labelledby="svg-q17-title">
          <title id="svg-q17-title">A small square labeled 6 inches by 6 inches containing 156 clovers next to a much larger meadow square labeled 8 feet by 8 feet (not drawn to scale).</title>
          <rect x="28" y="64" width="66" height="66" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
          <text x="61" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">156</text>
          <text x="61" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">clovers</text>
          <text x="61" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">6 in</text>
          <text x="16" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d" transform="rotate(-90 16 102)">6 in</text>

          <path d="M120 97 L172 97" stroke="#475467" stroke-width="2.5" stroke-dasharray="5 4"/>
          <polygon points="172,97 162,91 162,103" fill="#475467"/>
          <text x="146" y="85" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">scale up!</text>

          <rect x="206" y="24" width="128" height="128" rx="12" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>
          <text x="270" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">? four-leaf</text>
          <text x="270" y="103" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">clovers</text>
          <text x="270" y="16" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">8 feet</text>
          <text x="352" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d" transform="rotate(90 352 92)">8 feet</text>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — 4-Leaf Clovers in One Small Square",
        text: "First find how many of the 156 clovers in the 6 in × 6 in square have 4 leaves: 156 ÷ 12 = 13 four-leaf clovers.",
      },
      {
        label: "Hint 2 — Convert Feet to Inches",
        text: "1 foot = 12 inches, so two 6-inch squares fit along 1 foot. Along an 8-foot side (96 inches), how many 6-inch lengths fit? 96 ÷ 6 = 16!",
      },
      {
        label: "Hint 3 — Count ALL Small Squares in the Big Square",
        text: "Because the meadow is a 2D square, 16 small squares fit across AND 16 fit down: 16 × 16 = 256 small squares! Now multiply 256 × 13.",
      },
    ],
    grade(rawInput) {
      const parsed = parseNumericPrefix(rawInput, ["4-leaf clovers", "four-leaf clovers", "clovers"]);
      if (parsed.ok && Math.abs(parsed.value - 3328) < 1e-9) {
        return {
          correct: true,
          message: "Brilliant! 256 small squares × 13 four-leaf clovers each = 3,328!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 13) < 1e-9) {
        return {
          correct: false,
          message:
            "Great start! 13 is the number of 4-leaf clovers in ONE 6 in × 6 in square. Now find how many of those squares fit in 8 ft × 8 ft!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 169) < 1e-9) {
        return {
          correct: false,
          message:
            "Nice job finding 13 four-leaf clovers in the small square! Next, convert 8 feet to inches (96 in) and find how many 6 in × 6 in squares fit inside 96 in × 96 in.",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 208) < 1e-9) {
        return {
          correct: false,
          message:
            "Ooh, 16 × 13 = 208 counts only ONE row of 16 small squares! Since it's an 8 ft BY 8 ft square, there are 16 rows of 16 squares (256 total).",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 39936) < 1e-9) {
        return {
          correct: false,
          message:
            "Awesome area math! 39,936 is ALL the clovers in the big square — one last step: only 1/12 of them have 4 leaves, so divide by 12!",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Watch out for TWO big steps: (1) only 1/12 of the clovers have 4 leaves, and (2) convert 8 feet into inches before finding how many 6 in × 6 in squares fit.",
      };
    },
    finalAnswerDisplay: "3,328 four-leaf clovers",
    steps: [
      {
        title: "Find 4-leaf clovers in one 6 in × 6 in square",
        body: "1/12 of 156 clovers have 4 leaves: 156 ÷ 12 = 13 four-leaf clovers in each 6 in × 6 in square.",
      },
      {
        title: "Convert 8 feet into inches",
        body: "Since 1 foot = 12 inches, 8 feet = 8 × 12 = 96 inches.",
      },
      {
        title: "Find how many 6-inch squares fit along one side",
        body: "96 inches ÷ 6 inches = 16 small squares fit along one side. (Quick check: 6 inches is half a foot, so 2 fit per foot → 2 × 8 = 16.)",
      },
      {
        title: "Find the total number of small squares in the 8 ft × 8 ft square",
        body: "There are 16 rows of 16 small squares: 16 × 16 = 256 small squares total.",
      },
      {
        title: "Multiply by 13 four-leaf clovers per square",
        body: "256 × 13 = (256 × 10) + (256 × 3) = 2,560 + 768 = 3,328 four-leaf clovers.",
      },
    ],
  },

  {
    id: "q20",
    testNumber: 20,
    title: "The Four Hats Logic Puzzle",
    topic: "Logic",
    inputMode: "numeric",
    placeholder: "0, 1, 2, or 3",
    formatHint: "Enter how many friends (0, 1, 2, or 3).",
    prompt:
      "Three friends are playing a game. They have four hats in a box, two blue hats and two red hats. Each friend closes their eyes and randomly chooses a hat and puts it on. The leftover hat remains in the box. After opening their eyes, they can see their friend's hats but not their own. Rohan sees that Shryta is wearing a red hat and Alex is wearing a blue hat. Out of the three friends, how many of them know the color of their own hat?",
    diagram: {
      caption: "4 hats total (2 Blue, 2 Red). Each friend sees the other two hats, not their own.",
      svg: `
        <svg role="img" viewBox="0 0 430 165" width="410" height="158" aria-labelledby="svg-q20-title">
          <title id="svg-q20-title">Three friends in a hat game: Shryta wears a red hat, Alex wears a blue hat, Rohan wears an unknown hat marked with a question mark, and one mystery hat remains in the box. Four hats total: two red and two blue.</title>

          <!-- Shryta: Red hat -->
          <g transform="translate(26, 22)">
            <path d="M18 36 C18 14, 62 14, 62 36 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
            <rect x="10" y="34" width="60" height="8" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
            <circle cx="40" cy="66" r="20" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
            <circle cx="33" cy="63" r="2.2" fill="#182230"/>
            <circle cx="47" cy="63" r="2.2" fill="#182230"/>
            <path d="M34 73 Q40 78 46 73" fill="none" stroke="#182230" stroke-width="2" stroke-linecap="round"/>
            <text x="40" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#182230">Shryta</text>
            <text x="40" y="123" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">Red hat</text>
          </g>

          <!-- Alex: Blue hat -->
          <g transform="translate(132, 22)">
            <path d="M18 36 C18 14, 62 14, 62 36 Z" fill="#2563eb" stroke="#1e40af" stroke-width="2"/>
            <rect x="10" y="34" width="60" height="8" rx="4" fill="#2563eb" stroke="#1e40af" stroke-width="2"/>
            <circle cx="40" cy="66" r="20" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
            <circle cx="33" cy="63" r="2.2" fill="#182230"/>
            <circle cx="47" cy="63" r="2.2" fill="#182230"/>
            <path d="M34 73 Q40 78 46 73" fill="none" stroke="#182230" stroke-width="2" stroke-linecap="round"/>
            <text x="40" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#182230">Alex</text>
            <text x="40" y="123" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">Blue hat</text>
          </g>

          <!-- Rohan: Mystery hat -->
          <g transform="translate(238, 22)">
            <path d="M18 36 C18 14, 62 14, 62 36 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="10" y="34" width="60" height="8" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
            <text x="40" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="#182230">?</text>
            <circle cx="40" cy="66" r="20" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
            <circle cx="33" cy="63" r="2.2" fill="#182230"/>
            <circle cx="47" cy="63" r="2.2" fill="#182230"/>
            <path d="M34 73 Q40 78 46 73" fill="none" stroke="#182230" stroke-width="2" stroke-linecap="round"/>
            <text x="40" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#182230">Rohan</text>
            <text x="40" y="123" text-anchor="middle" font-size="12" font-weight="800" fill="#475467">Red or Blue?</text>
          </g>

          <!-- Leftover Box -->
          <g transform="translate(340, 48)">
            <rect x="4" y="14" width="62" height="48" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
            <line x1="4" y1="28" x2="66" y2="28" stroke="#b45309" stroke-width="2"/>
            <text x="35" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">?</text>
            <text x="35" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Box</text>
            <text x="35" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#475467">1 hat left</text>
          </g>
        </svg>
      `,
    },
    hints: [
      {
        label: "Hint 1 — When Can Someone Be 100% Sure?",
        text: "There are only 2 Red hats and 2 Blue hats total. You can only know your OWN hat color for sure if you see BOTH hats of the same color on your two friends!",
      },
      {
        label: "Hint 2 — Try Case 1: What if Rohan Wears RED?",
        text: "Suppose Rohan = Red (so Shryta = Red, Alex = Blue, Rohan = Red). Rohan sees Red + Blue. Shryta sees Red + Blue. Alex sees Red + Red! How many friends know their hat?",
      },
      {
        label: "Hint 3 — Try Case 2: What if Rohan Wears BLUE?",
        text: "Now suppose Rohan = Blue (so Shryta = Red, Alex = Blue, Rohan = Blue). Check who sees TWO hats of the same color now — you'll get the exact same count!",
      },
    ],
    grade(rawInput) {
      const cleaned = cleanNumberText(rawInput);
      if (cleaned === "one" || cleaned === "one friend") {
        return {
          correct: true,
          message: "Brilliant logic! No matter whether Rohan wears Red or Blue, exactly 1 friend sees two matching hats and knows their own color.",
        };
      }
      if (cleaned === "alex" || cleaned === "shryta" || cleaned === "rohan") {
        return {
          correct: false,
          message:
            "Good thinking about who can tell! The question asks HOW MANY friends know the color of their own hat — enter a number (0, 1, 2, or 3).",
        };
      }
      const parsed = parseNumericPrefix(rawInput, ["friends", "friend", "people", "person"]);
      if (parsed.ok && Math.abs(parsed.value - 1) < 1e-9) {
        return {
          correct: true,
          message: "Brilliant logic! Whether Rohan has Red or Blue, exactly 1 friend sees two matching hats and knows their own hat color!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 2) < 1e-9) {
        return {
          correct: false,
          message:
            "Check each friend one by one! Suppose Rohan wears Red (so Shryta = Red, Alex = Blue, Rohan = Red). Both Rohan and Shryta see 1 Red and 1 Blue — so NEITHER of them can tell!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 0) < 1e-9) {
        return {
          correct: false,
          message:
            "Wait — someone DOES know! Because 3 friends are wearing hats from only 2 colors, two friends MUST wear the same color, and the third friend sees both of them!",
        };
      }
      if (parsed.ok && Math.abs(parsed.value - 3) < 1e-9) {
        return {
          correct: false,
          message:
            "Can Rohan know his own hat? He sees 1 Red (Shryta) and 1 Blue (Alex), so his own hat could be the leftover Red OR the leftover Blue!",
        };
      }
      return {
        correct: false,
        message:
          "Not quite yet! Test BOTH possibilities for Rohan's hat (Red or Blue) and count who sees two hats of the exact same color.",
      };
    },
    finalAnswerDisplay: "1 friend",
    steps: [
      {
        title: "Find the rule for knowing your own hat",
        body: "There are 2 Red hats and 2 Blue hats total. If you see 1 Red and 1 Blue, the other two hats (yours and the box's) are 1 Red and 1 Blue, so you CAN'T tell. If you see 2 of the SAME color, both hats of that color are taken, so you KNOW your hat must be the other color!",
      },
      {
        title: "Test Case 1: Suppose Rohan is wearing a RED hat",
        body: "Hats worn: Shryta = Red, Alex = Blue, Rohan = Red. Rohan sees Red & Blue (unsure). Shryta sees Red & Blue (unsure). Alex sees Red & Red — so Alex KNOWS his hat is Blue! That's 1 friend.",
      },
      {
        title: "Test Case 2: Suppose Rohan is wearing a BLUE hat",
        body: "Hats worn: Shryta = Red, Alex = Blue, Rohan = Blue. Rohan sees Red & Blue (unsure). Alex sees Red & Blue (unsure). Shryta sees Blue & Blue — so Shryta KNOWS her hat is Red! That's also 1 friend.",
      },
      {
        title: "Combine both cases",
        body: "Even without knowing Rohan's hat color, in EVERY possible case exactly 1 of the three friends knows the color of their own hat!",
      },
    ],
  },
];

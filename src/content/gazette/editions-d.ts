import type { Edition } from "./types";

const KARLEY = "Karley Weir, Founder of Trichollective";

export const editionsD: Edition[] = [
  /* ------------------------------------------------------------------ */
  /* 10. The Christmas edition                                           */
  /* Brought to you by LIVDOR, with their monthly partner feature.       */
  /* Karley's column "Out and about with Trichollective", and the        */
  /* 12 Days of Christmas calendar (src/content/advent.ts).              */
  /* ------------------------------------------------------------------ */
  {
    number: 10,
    slug: "the-christmas-edition",
    // Open to everyone, so the 12 Days of Christmas can bring new people in.
    openToAll: true,
    title: "The Christmas edition",
    fade: "Out and about with Trichollective, and twelve days of gifts for our community.",
    theme: "Christmas",
    standfirst:
      "Karley takes you out and about with Trichollective this season, from Little Lady Locks in Manchester to ART in London, with honest conversations from the clinic room, three things to get in place before 2027 and a gift a day from 12 to 23 December.",
    coverImageKey: "headSpa",
    supportedBy: { name: "LIVDOR", slug: "livdor", url: "https://www.livdor.com" },
    coverTone: "dark",
    festive: "christmas",
    audience: ["cosmetic", "clinical", "medical"],
    published: "2026-12-04",
    pages: [
      {
        kind: "letter",
        title: "So grab a cuppa and come with me.",
        blocks: [
          { type: "p", text: "Hello everyone, and a big welcome to this edition of Trichozette." },
          {
            type: "p",
            text: "I want to start with a huge congratulations to Ashley-Marie Higgins, who won Pride of the Industry at the Pro Hair Awards, sponsored by Passion4hair. I've visited Ashley-Marie's salon before and recently went back to Manchester with Debbie Digby to spend time with her at Little Lady Locks. Having seen some of the work that goes into supporting children and young people experiencing hair loss, I was so pleased to see her get that recognition.",
          },
          {
            type: "p",
            text: "I've also been to the House of Hair with Jude Bale, where we worked with Drew to launch Secret Recovery and spent time with Kate, who had experienced hair loss after breast cancer. I visited Rosalia and her team at Alchemy in Caddington as they celebrated 11 years in business, went to ART in London where Brian Plunkett announced his retirement, and got to sit on the other side of the classroom for a change at Malibu C training.",
          },
          {
            type: "p",
            text: "So grab a cuppa and come with me. I've got some lovely people to tell you about, a few honest conversations from the clinic room, and three things I'd get in place before we go into 2027.",
          },
          {
            type: "p",
            text: "And because it is Christmas, we have something new for you. From 12 to 23 December a door opens in this edition every morning, with a gift from a brand we trust or something from us to help you into the new year. You will find the doors on the next page.",
          },
        ],
        signoff: KARLEY,
      },
      {
        kind: "advent",
        kicker: "12 Days of Christmas",
        title: "Twelve days of gifts for the people who look after hair and scalps.",
        intro:
          "One door opens here every morning from Saturday 12 to Wednesday 23 December. Behind each one is an offer from a brand we trust, something to learn or a little help for the year ahead, and every gift is free to claim with a Trichollective account.",
      },
      {
        kind: "perspectives",
        kicker: "Three perspectives",
        title: "Knowing who to turn to gives a worried client a clear next step.",
        intro:
          "I always enjoy being in a room with people who see hair and scalp concerns from different perspectives. Knowing who to turn to makes it easier to give someone a clear next step when they're sitting in your chair, worried and unsure where to go.",
        views: [
          {
            discipline: "cosmetic",
            heading: "The hairdresser is often the first to notice.",
            blocks: [
              { type: "p", text: "A hairdresser might be the first to spot a change because they've seen that same client every six weeks for years." },
            ],
          },
          {
            discipline: "clinical",
            heading: "The trichologist has time to look and listen.",
            blocks: [
              { type: "p", text: "In my role as a cosmetic trichologist, I can spend time looking at the hair and scalp and listening to what the client has noticed." },
            ],
          },
          {
            discipline: "medical",
            heading: "The medical professional can investigate.",
            blocks: [{ type: "p", text: "A dermatologist or another medical professional can investigate where that's needed." }],
          },
        ],
      },
      {
        kind: "partner",
        kicker: "Our Christmas partner",
        label: "Partner feature",
        title: "This Christmas edition is brought to you by LIVDOR.",
        standfirst:
          "LIVDOR is a British haircare brand founded by Adam Bond in early 2025, after his own experience of hair loss. As a Founding Premium Partner of Trichollective, LIVDOR supports this Christmas edition of Trichozette.",
        partner: { name: "LIVDOR", slug: "livdor", url: "https://www.livdor.com", ctaLabel: "Visit livdor.com" },
        theme: { paper: "#f4f3f0", ink: "#0f1e35", accent: "#e0463e", onAccent: "#ffffff" },
        imageKey: "ire13",
        blocks: [
          {
            type: "p",
            text: "Having explored clinic treatments himself, Adam wanted to make laser hair growth technology more accessible for people to use at home. Today he focuses on developing LIVDOR and building relationships with hair and scalp professionals across the UK and Ireland.",
          },
          {
            type: "p",
            text: "Inside this edition, Adam explains the difference between laser and LED devices in plain language, so practitioners have a clear way to talk clients through the technology and set honest expectations.",
          },
          { type: "pull", text: "Adam wanted to make laser hair growth technology more accessible for people to use at home." },
        ],
        facts: [
          { label: "Founder", value: "Adam Bond" },
          { label: "What it is", value: "A laser cap for use at home", href: "https://www.livdor.com" },
          { label: "Inside this edition", value: "Laser and LED, explained", href: "#laser-and-led" },
          { label: "Live masterclass", value: "Wednesday 16 December, 7pm", href: "/events/laser-led-and-dose" },
          { label: "Partner page", value: "LIVDOR on Trichollective", href: "/partners/livdor" },
        ],
        disclosure:
          "LIVDOR is a Founding Premium Partner of Trichollective and supports this edition. Trichollective wrote and edited this page and kept editorial control.",
      },
      {
        // Karley's own photographs from her visits this season (Drive links in her email of 18 November).
        // Captions describe the scene only: Karley to confirm who and where before any names are added.
        kind: "gallery",
        kicker: "This season in pictures",
        title: "Karley spent the autumn in salons, clinics and classrooms across the country.",
        intro: "A few of the moments from this season, before the doors of the 12 Days of Christmas open.",
        photos: [
          { imageKey: "xmasChristmasTeam", caption: "A salon already dressed for Christmas, with the team on the stairs." },
          { imageKey: "xmasHeadSpa", caption: "A Head Spa gives a client time, and often the space to mention what has been worrying them." },
          { imageKey: "xmasSalonTeam", caption: "Time with a salon team who make their clients feel welcome from the door." },
          { imageKey: "xmasTrainingGroup", caption: "Back in the classroom, with colleagues learning alongside each other." },
          { imageKey: "xmasGroupEvening", caption: "An evening with colleagues from across the industry." },
          { imageKey: "xmasChristmasSalon", caption: "Garlands up and the season under way." },
          { imageKey: "xmasClassroom", caption: "Catching up between sessions." },
          { imageKey: "xmasArtLondon", caption: "So much of what we learn comes from colleagues who make time to talk." },
        ],
      },
      {
        kind: "article",
        kicker: "Pride of the Industry",
        title: "Ashley-Marie Higgins and Little Lady Locks have been recognised for the work they do for children.",
        standfirst: "Karley went back to Manchester with Debbie Digby to spend time at Little Lady Locks.",
        imageKey: "littleLadyLocksDreams",
        blocks: [
          {
            type: "p",
            text: "I'd visited Ashley-Marie's salon in Manchester before, and I plan to keep going back. This time, I went with Debbie Digby, who wanted to spend time with Ashley-Marie and see how she could support Little Lady Locks through her business, Passion4hair. It was lovely to go back together and hear more about what Ashley-Marie and her team are doing for children and young people experiencing hair loss.",
          },
          {
            type: "p",
            text: "When you work in hair replacement, it's easy to jump straight into talking about fittings, hair and how everything works. Spending time with Ashley-Marie makes me think about the everyday things that matter to a young person and their family. It might be getting ready for school, going to a party or feeling comfortable having their photo taken. I'd love to hear more from Ashley-Marie about what families need when they first get in touch and how those of us in the hair industry can help.",
          },
          {
            type: "pull",
            text: "I love seeing people in our industry pull together like this.",
          },
          {
            type: "p",
            text: "Jude Bale from Secret Hair Solutions is also working with Little Lady Locks, bringing her experience in hair replacement to support the charity. Debbie came to see what she could offer through Passion4hair. I love seeing people in our industry pull together like this. I want to keep visiting, stay in touch with Ashley-Marie and hear from her about what would genuinely help as the work continues.",
          },
          {
            type: "p",
            text: "A huge congratulations to you, Ashley-Marie, and to the team around you. It was lovely to see your work recognised at the Pro Hair Awards, and I'd love to give you the space to share more of your story in a future edition of Trichozette, in your own words.",
          },
        ],
      },
      // Abigail Bond's patient perspective (ABIGAIL_BOND_PAGE, below) goes back here, after Pride of the Industry, once she approves it.
      {
        kind: "article",
        kicker: "Secret Recovery",
        title: "Secret Recovery gives people their hair back after cancer treatment.",
        standfirst: "Karley, Jude Bale and Drew launched the new hair replacement service at the House of Hair.",
        imageKey: "salon",
        blocks: [
          {
            type: "p",
            text: "I went to the House of Hair with Jude Bale from Secret Hair Solutions, where we worked with Drew to launch Secret Recovery, our new hair replacement service for people who have experienced hair loss following cancer treatment.",
          },
          {
            type: "p",
            text: "We worked with Kate, who had experienced hair loss after breast cancer. The moment that's stayed with me was seeing Kate with her hair again and seeing what that meant for her confidence. Hair is so personal. The way you wear it, how it feels and how you recognise yourself in the mirror are things you can take for granted until you've had to go without them.",
          },
          {
            type: "p",
            text: "I loved working with Jude and Drew on this. Being there with Kate reminded me how much an appointment like this comes down to giving somebody time. Time to say what they want, talk through what feels comfortable and decide how they want to wear their hair in everyday life. I'm so pleased we got to launch Secret Recovery together at the House of Hair. If Kate would ever like to share more of her experience in Trichozette, I'd love for you to hear it from her.",
          },
        ],
      },
      {
        kind: "article",
        kicker: "Members",
        title: "Alchemy in Caddington has spent eleven years giving clients time to talk.",
        standfirst: "Rosalia and her team showed Karley their Head Spa and the conversations it has opened up.",
        imageKey: "headSpa",
        blocks: [
          {
            type: "p",
            text: "I went to see Rosalia and her team at Alchemy, a beautiful salon in Caddington and part of our Trichollective community. They've recently celebrated 11 years in business, which is such a lovely milestone for Rosalia and the whole team. I wanted to see their Head Spa and hear about the opportunities it's opened up for them.",
          },
          {
            type: "p",
            text: "One thing I love about a Head Spa is the time it gives people to talk. Someone might book because they want a bit of time to themselves and then mention that their scalp has been uncomfortable for months, or that they've noticed more hair coming out when they wash it. Their hairdresser might be the first person they feel comfortable saying that to.",
          },
          {
            type: "p",
            text: "A salon team can make that conversation feel easier by listening, asking when the client first noticed the change and knowing who to signpost them to if they need further support. I'd love to hear more from Rosalia and the team about how they introduced the Head Spa to clients who already knew them, what people asked before booking and what the team learned in those first few months. Those are the details I'd want to hear if I were thinking about adding a service myself.",
          },
        ],
      },
      {
        kind: "article",
        kicker: "ART in London",
        title: "Brian Plunkett announced his retirement at ART in London.",
        standfirst: "Karley spent the day with colleagues from across the profession.",
        imageKey: "london",
        blocks: [
          {
            type: "p",
            text: "At ART in London, I spent time with trichologist John Bellfield, dermatologist John English, Brian Plunkett and other colleagues from across the profession.",
          },
          {
            type: "p",
            text: "Brian Plunkett announced his retirement at the event, and I wanted to give that a proper mention. So much of what we learn in this profession comes from people making time to share their experience and talk things through with colleagues. I'm glad I was there for that moment, and I wish Brian all the very best for his retirement.",
          },
        ],
      },
      {
        kind: "article",
        kicker: "Education",
        title: "Clients deserve to know what you are using and why you have chosen it.",
        standfirst: "Karley went back to the classroom for Malibu C training, alongside many Trichollective members.",
        imageKey: "learning",
        blocks: [
          {
            type: "p",
            text: "I also attended Malibu C training, and it was lovely to see so many Trichollective members there. I teach as part of my work, so I really enjoy being the one asking questions and making notes for a change. Through my education work with Passion4hair, we also had eight trichologists attend a recent scalp-care training session.",
          },
          {
            type: "p",
            text: "One conversation I keep coming back to is how we explain the difference between clarifying and chelating in words a client can follow. If I'm choosing a product as part of an appointment, I want to be able to tell them what I'm using, why I've chosen it and what they can reasonably expect from that service.",
          },
          {
            type: "p",
            text: "The same goes for newer ingredients and devices. If a client shows me a peptide spray or a laser device they've seen online, I want to know what evidence is available for that specific product or device, who took part in the study and what was measured. Those are the details I want to understand before I talk to someone about where to spend their money.",
          },
        ],
      },
      {
        kind: "partner",
        kicker: "LIVDOR",
        label: "Sponsored partner feature",
        anchor: "laser-and-led",
        // Every quotation is from Adam Bond's written answers of 12 November 2026, trimmed to whole sentences.
        // Awaiting: Karley's check of the clinical wording, then Adam's approval.
        title: "Laser and LED, explained.",
        standfirst:
          "Clients often ask what the difference is between a laser cap and an LED device. Adam Bond, founder of LIVDOR, answers in plain language, so practitioners have a clear way to explain the technology and set honest expectations.",
        partner: { name: "LIVDOR", slug: "livdor", url: "https://www.livdor.com", ctaLabel: "Visit livdor.com" },
        theme: { paper: "#f4f3f0", ink: "#0f1e35", accent: "#e0463e", onAccent: "#ffffff" },
        imageKey: "livdorCap",
        explainer: "laser-led",
        gallery: ["livdorLifestyleReading", "livdorLifestyleLaptop"],
        blocks: [
          { type: "h", text: "The difference, in plain terms" },
          {
            type: "p",
            text: "“The main difference is how the light is delivered,” Adam says. “Lasers produce a more focused, directional beam of light, whereas LEDs produce light that spreads out more widely. Think of it a bit like the difference between a focused beam and a normal torch.”",
          },
          {
            type: "p",
            text: "“Both can be used in hair growth treatments, but they aren't quite the same technology. There has been some encouraging research into both, although laser therapy has been studied extensively for pattern hair loss. At LIVDOR, we've chosen to use 272 laser diodes rather than LEDs, delivering focused red light across the scalp.”",
          },
          { type: "pull", text: "It's not simply a case of more power being better." },
          { type: "h", text: "Three specifications to compare" },
          {
            type: "list",
            items: [
              "Wavelength: “essentially the colour of the light. Red light between 630 and 660nm has been widely studied for hair growth, and LIVDOR uses 650nm.”",
              "Power: “how much light each laser produces. LIVDOR uses 5mW per laser. It's not simply a case of more power being better, though. What matters is delivering the right amount of light over a treatment session.”",
              "Number of lasers: “important for coverage. However, it's not just about having the highest number. How those lasers are positioned and how the light is delivered are equally important.”",
            ],
          },
          { type: "h", text: "What a home routine looks like" },
          {
            type: "p",
            text: "“With LIVDOR, it's really straightforward. You wear the cap for 30 minutes, three times a week,” Adam says. “The biggest thing I always emphasise is consistency. It's a bit like going to the gym. You wouldn't expect to see a difference after one session. It's about building it into your routine and sticking with it over several months.”",
          },
          { type: "h", text: "The most common misunderstanding" },
          {
            type: "p",
            text: "“One of the biggest misunderstandings is that all red light caps are basically the same. They can look very similar from the outside, but the technology inside can be quite different. Some use lasers, some use LEDs and others use a combination. People sometimes assume that more lights or more power automatically means better results, which isn't necessarily true.”",
          },
          {
            type: "callout",
            title: "Before suggesting a home-use device",
            text: "“The first thing is understanding what's causing the hair loss and how advanced it is,” Adam says. “Low-level laser therapy is generally best suited to people with pattern hair thinning where the hair follicles are still active. It isn't creating brand new follicles where they've been permanently lost. Practitioners should also check for any relevant scalp conditions, medications that increase sensitivity to light or other reasons the treatment might not be suitable.”",
          },
          {
            type: "callout",
            title: "Join the masterclass on Wednesday 16 December at 7pm",
            text: "Adam Bond and Karley Weir co-present “Laser, LED and dose: understanding the specifications”, live online and sponsored by LIVDOR. It is free for every member, and non-members can buy a guest ticket. Reserve your place at trichollective.net/events/laser-led-and-dose.",
          },
          {
            type: "quiz",
            question: "A client says a cap with more lights must work better. What is the most accurate reply?",
            options: [
              "Yes, more diodes always means a better result.",
              "Not necessarily: wavelength, power per diode, placement and consistent use all matter.",
              "Only LED caps are worth considering.",
            ],
            answer: 1,
            explain: "Adam's point is that no single number tells the whole story. Compare wavelength, power and coverage, look at the published research, and make sure the client can keep to the routine.",
          },
        ],
        facts: [
          { label: "Founder", value: "Adam Bond" },
          { label: "Technology", value: "Low-level laser, 272 diodes at 650nm, 5mW per diode" },
          { label: "Routine", value: "30 minutes, three times a week (per LIVDOR's instructions)" },
          { label: "Live masterclass", value: "Wednesday 16 December, 7pm", href: "/events/laser-led-and-dose" },
          { label: "Partner page", value: "LIVDOR on Trichollective", href: "/partners/livdor" },
        ],
        disclosure:
          "LIVDOR is a Founding Premium Partner of Trichollective and sponsors this feature. Trichollective wrote and edited it from Adam Bond's written answers and kept editorial control. It describes a product and is not medical advice.",
      },
      {
        kind: "article",
        kicker: "From the clinic room",
        title: "Clients want to understand what they are paying for before they commit.",
        standfirst: "These are the questions Karley is hearing right now, and what happens when the phone rings mid-appointment.",
        imageKey: "clinic",
        blocks: [
          {
            type: "pull",
            text: "Am I shedding more than usual? Is my hair breaking or coming out at the root? Why does my parting look wider? Where do I even start with my scalp?",
          },
          {
            type: "p",
            text: "Quite often, someone comes in with a list of things they've already tried or screenshots of products they're thinking about buying. I usually start with what they noticed first, when it changed and what they're using now. From there, I can talk through what I'm seeing from a cosmetic trichology perspective and whether it would be helpful for them to speak to their GP or another professional.",
          },
          {
            type: "p",
            text: "I hear plenty of practical questions too. How much will it cost? How long will it take? Does the booking fee come off the appointment price? Will I need to come back? In my own clinic, people want to understand what they're paying for and what happens afterwards before they commit. I'd be interested to hear whether salon and clinic owners in other areas are seeing the same thing and what's happening in their diaries.",
          },
          { type: "h", text: "When the phone rings and you're already with a client" },
          {
            type: "p",
            text: "A missed call, a no-show, a follow-up you promised to send and consultation notes you still need to finish. Each sounds like a small job until they all land on the same day and you're still doing admin at home in the evening.",
          },
          {
            type: "p",
            text: "I've been introducing Kiera SI on the booking side of my own business. What I'm interested in is whether it helps someone find the right appointment, see what it costs and know how to reach me when they need a personal answer. If someone has taken a while to build up to asking for help about their hair, I want that first contact to feel straightforward and welcoming.",
          },
        ],
      },
      {
        // Events created 3 December 2026 with topics only; presenters to be added once Karley confirms them.
        kind: "glance",
        kicker: "Masterclass programme",
        title: "A live masterclass every month takes you from December to June.",
        rows: [
          { label: "Wednesday 16 December, 7pm", value: "Laser, LED and dose: understanding the specifications, with Adam Bond and Karley Weir. Sponsored by LIVDOR.", href: "/events/laser-led-and-dose" },
          { label: "Wednesday 20 January, 7pm", value: "Hair loss after cancer treatment: the first appointment and the choices in hair replacement.", href: "/events/masterclass-hair-loss-after-cancer-treatment" },
          { label: "Wednesday 17 February, 7pm", value: "Clarifying and chelating: explaining mineral build-up to a client in words they can follow.", href: "/events/masterclass-clarifying-and-chelating" },
          { label: "Wednesday 17 March, 7pm", value: "When to refer: recognising the scalp concerns that need a medical opinion.", href: "/events/masterclass-when-to-refer" },
          { label: "Wednesday 21 April, 7pm", value: "Introducing a Head Spa service: consultation, pricing and aftercare.", href: "/events/masterclass-introducing-a-head-spa-service" },
          { label: "Monday 26 April", value: "Trichollective UK 2027 at Whittlebury Hall, a full day in person.", href: "/events/trichollective-uk-2027" },
          { label: "Wednesday 19 May, 7pm", value: "Supporting children and young people who are experiencing hair loss.", href: "/events/masterclass-supporting-children-with-hair-loss" },
          { label: "Wednesday 16 June, 7pm", value: "Reading the evidence: how to assess a claim about a device or an ingredient.", href: "/events/masterclass-reading-the-evidence" },
          { label: "How to join", value: "Masterclasses are live online and free for members, with every recording kept on Trichollective TV. Reserve your place at trichollective.net/events." },
        ],
      },
      {
        kind: "interactive",
        kicker: "Before 2027",
        title: "Three things are worth getting in place before the new year.",
        intro: "Tick each one off as you do it.",
        blocks: [
          {
            type: "checklist",
            title: "Before we go into 2027",
            items: [
              "Try booking with yourself from your phone. Start wherever a new client is most likely to find you, whether that's Instagram, Google or your website. Can you tell which appointment to choose, what it costs and what happens once you book?",
              "Know who you can refer people to. Think about the questions you already get in your salon or clinic, and make those introductions now so you have someone to call when a client needs a next step.",
              "Put some education in your diary. Pick something you're genuinely interested in and give yourself the time to go.",
            ],
          },
          {
            type: "p",
            text: "At the end of an appointment, make sure the client also knows what happens next and when they'll hear from you.",
          },
          {
            type: "callout",
            title: "Trichollective UK, Monday 26 April 2027",
            text: "If you'd love to spend a day learning and meeting people who work across hair and scalp care, come and join us at Whittlebury Hall. We're bringing together salon professionals, trichologists and medical practitioners. Come with a question you've been wanting to ask or a conversation you'd love to have with someone outside your own area of work. Tickets are at trichollective.net/events/trichollective-uk-2027.",
          },
        ],
      },
      {
        kind: "article",
        kicker: "Christmas",
        title: "One Christmas offer on the front desk works best when the buyer can explain it in a sentence.",
        standfirst: "Karley's idea for a simple gift your clients will want to give.",
        imageKey: "products",
        blocks: [
          {
            type: "p",
            text: "If I were putting one Christmas offer on the front desk, I'd choose something the person buying it can explain in a sentence. A Head Spa gift voucher is a lovely example. Put the appointment length, what's included and how to book somewhere easy to see. For someone who already enjoys a particular range, a small home-care duo based on what they actually use can make a thoughtful gift too.",
          },
          {
            type: "p",
            text: "If you're buying for someone experiencing hair loss, think about what they'd feel comfortable receiving. A general voucher can give them the choice to book something they want, in their own time.",
          },
        ],
      },
      {
        kind: "cta",
        kicker: "Thank you",
        title: "Thank you for reading Trichozette this year.",
        intro: "If you have something to share, there is space here for it.",
        blocks: [
          {
            type: "p",
            text: "Thank you to everyone who welcomed me in and took the time to show me what they're working on. And thank you to all of you for reading Trichozette and being part of Trichollective.",
          },
          {
            type: "p",
            text: "If you've brought a new service into your salon, found a better way to manage bookings or met someone who's changed how you support your clients, I'd genuinely love to hear about it. You never know who else in our community is trying to work through the same thing.",
          },
          { type: "p", text: "Karley x" },
        ],
        offers: ["account", "member", "business"],
      },
    ],
    sources: [
      { label: "LIVDOR", url: "https://www.livdor.com" },
      { label: "Passion4hair", url: "https://www.passion4hair.com" },
      { label: "Little Lady Locks", url: "https://www.littleladylocks.com" },
    ],
  },
];

/**
 * Abigail Bond's patient perspective, held out of the Christmas edition until she approves it.
 * To publish it, put `ABIGAIL_BOND_PAGE` back in the edition's pages after Pride of the Industry.
 */
export const ABIGAIL_BOND_PAGE: Edition["pages"][number] = {
    // Abigail Bond's written answers of 18 November 2026, forwarded by Karley. Spelling and punctuation
    // tidied only, as Abigail asked. Karley promised Abigail sight of the finished article before publication.
    kind: "article",
    kicker: "The patient perspective",
    title: "Abigail Bond wants every professional to remember that kindness matters most.",
    standfirst:
      "Abigail was the first patient perspective speaker at the very first Trichollective event. Six years into her own hair loss journey, she tells us what helped, what didn't, and what she wishes every hairdresser, trichologist and doctor understood.",
    imageKey: "hairDetail",
    blocks: [
      {
        type: "p",
        text: "“My name is Abigail Bond. Around six years ago I began to lose my hair and was diagnosed with alopecia. GPs were not very interested and just wanted to prescribe me creams. Meanwhile I was losing all my hair. I spent hours researching, not giving up hope even though I felt pretty hopeless. Unfortunately, in the eyes of the UK, alopecia is seen as a cosmetic issue. I eventually started a JAK inhibitor in January 2025.”",
      },
      { type: "h", text: "Losing her hair, and finding her confidence again" },
      {
        type: "p",
        text: "“Hair loss to begin with really affected my confidence, and I remember thinking, how will I survive? My hair was a huge part of my identity. But then I found my first wig and it changed everything. I found all my confidence again, and I wished I had done it sooner.”",
      },
      {
        type: "p",
        text: "“Wearing wigs was a game changer for me, but you have to find the right one. I tried on so many bad ones in the early days.”",
      },
      { type: "pull", text: "We just need kindness, emotional support and compassion." },
      { type: "h", text: "Looking for support" },
      {
        type: "p",
        text: "“I would say there is little to no support, sadly, through GPs. I was lucky enough to find Tina at Christos Hair Loss Group, who finally gave me light and hope after everything.”",
      },
      { type: "h", text: "What she wishes professionals understood" },
      {
        type: "p",
        text: "“That we just need kindness, emotional support and compassion. People are often uncomfortable around women with no hair, and that makes us feel uncomfortable too.”",
      },
      {
        type: "callout",
        title: "Abigail's advice for your next appointment",
        text: "“Always have a closed-off space, so people can feel confident sitting in their hair loss. Give longer appointments that don't feel rushed, and don't push products on people.”",
      },
      { type: "h", text: "Telling her story at the first Trichollective event" },
      {
        type: "p",
        text: "“It was liberating. It gave me a huge confidence boost and really emphasised that everything happens for a reason. Sometimes we try so hard to make sense of something that has no sense, but I strongly believe that when you figure out the why, it can open up a whole new side of meaning.”",
      },
      { type: "h", text: "To anyone at the beginning" },
      {
        type: "p",
        text: "“Give yourself patience and time. It's so scary and overwhelming, but it does get easier. There are more options now too, so never give up.”",
      },
      {
        type: "p",
        text: "“Your hair doesn't define you. You are in control, and hair loss doesn't stop you from achieving everything in life that you want unless you let it. Sit in the feelings, work through them and find your confidence. Find your community online, because it helps so much. Reach out to other people who are going through the same thing and understand what you're feeling.”",
      },
    ],
};

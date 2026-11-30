/*
  Service details shown in the "Learn more" pop-up.

  How to add or change information:
  - Each key (taping, training, massage) matches data-info="..." on a "Learn more" button
    in index.html.
  - title:         heading of the pop-up.
  - summary:       short introduction at the top of the pop-up.
  - points:        short highlights shown as a list.
  - sectionsTitle: small heading above the sections (leave "" when there are no sections).
  - sections:      optional blocks with a heading, plus text and/or items. Add new blocks here.
                   text:  optional paragraph below the heading.
                   items: optional list shown below the text, e.g. items: ["First", "Second"].
                          Long lists (8 or more items) are shown in two columns on wider screens.
  - source:        optional note on where the information comes from (leave "" to hide it).
  - A new service needs a new key here and a button with the same data-info value.
  - Use plain text only (no HTML); quotes inside a text need a backslash: \"like this\".
  - After editing, raise the ?v= number of service-info.js in index.html so browsers
    load the new version.
*/
window.SERVICE_INFO = {
  taping: {
    title: "Kinesiology Taping",
    summary:
      "Kinesiology tape offers various specific uses. A physical therapist can evaluate your condition to determine the most effective application.",
    points: ["Supports movement", "Eases pain and spasms", "Stabilizes with athletic taping"],
    sectionsTitle: "How kinesiology tape is used",
    sections: [
      {
        heading: "Allowing motion",
        text: "Kinesiology tape can be used to help improve muscular firing and contraction patterns. This can lead to normalized muscular tone and can also help improve athletic performance, but some studies suggest the benefit is really linked to a placebo effect."
      },
      {
        heading: "Inhibition and pain management",
        text: "Kinesiology tape may help to decrease pain and muscle spasms. It can help decrease nerve pain signals to the brain, which can help decrease muscle guarding and protective spasms."
      },
      {
        heading: "Support and stability",
        text: "If you have a condition that requires a specific joint to be held in place, kinesiology taping may be right for you. Conditions like patellofemoral stress syndrome, iliotibial band friction syndrome, and shoulder instability may benefit from extra support provided by kinesiology tape. The tape can support your joint while still allowing for some motion."
      },
      {
        heading: "Decreasing swelling",
        text: "If you have had swelling from an injury or surgery, kinesiology tape may help decrease the swelling by decreasing pressure between the skin and underlying tissues. This provides a pathway for excess fluids to travel through."
      },
      {
        heading: "Scar tissue management",
        text: "After surgery or trauma, such as burns, scars can form. Sometimes the tissue underneath the scar binds to your skin and underlying fascia, limiting mobility and range of motion. Kinesiology tape can be used to manage scar tissue formation."
      }
    ],
    source: "From our Facebook post “How Kinesiology Tape Is Used,” November 27, 2026."
  },

  training: {
    title: "Personal Medical Training",
    summary:
      "One-to-one sessions tailored to you and your goals, for everyday life, after an injury or to stay active.",
    points: ["Tailored sessions", "Increased strength and mobility", "Improved energy levels"],
    sectionsTitle: "",
    sections: [
      {
        heading: "Why should you work with a personal trainer?",
        items: [
          "Receive an individualized fitness program",
          "Maximize your workout",
          "Get professional assistance to increase performance, strength, flexibility, endurance, posture, balance, coordination, cardiovascular health, and fitness",
          "Improve performance",
          "Learn proper form and technique for cardiovascular and strength training",
          "Prepare for a sport or event",
          "Gain balance and agility skills",
          "Improve competitiveness",
          "Reduce stress and anxiety",
          "Improve overall health",
          "Break up an old routine and add new exercises to your workout",
          "Reach or maintain a healthy body weight",
          "Shape and tone your body",
          "Increase energy and stamina"
        ]
      },
      {
        heading: "Our approach",
        text: "Our number one goal is injury prevention; our second goal is to improve performance. We use sports science to improve performance and help prevent injury."
      }
    ],
    source: ""
  },

  massage: {
    title: "Wellness Massage",
    summary:
      "Hands-on massage focused on relaxation, stress relief and overall well-being. It is a wellness service and does not treat specific medical conditions.",
    points: ["Relaxation", "Stress relief", "Overall well-being"],
    sectionsTitle: "",
    sections: [
      {
        heading: "What is Wellness Massage?",
        text: "Wellness Massage is wonderful! It can be all about relaxation and stress relief, as in a traditional full-body Swedish massage, or it can help unwind a particular body part that needs some extra attention. It can prepare you for an athletic event, smooth over tired muscles from a weekend warrior feat, or help you cleanse and detoxify with vigorous, draining-type strokes. But, unlike medical massage, wellness massage does not require a prescription or doctor’s referral in order to receive treatment. There’s no insurance billing, no elaborate medical charts, and no insurance companies, attorneys or other medical providers involved."
      },
      {
        heading: "Who does Wellness Massage help?",
        text: "Anyone who wants to relax, de-stress, detox, and practice the high art of self-care. Our skilled wellness massage therapists provide overall relief and full-body attention, or help those with specific needs, such as low back for gardeners, legs for weekend warriors, necks for sleeping funny, upper backs for overdoing rows. Check out the following list of reasons and types of people who get a wellness massage (or a package of massages):",
        items: [
          "Relaxation, relaxation, relaxation",
          "Personal reward or treat for having reached a goal",
          "General health maintenance and self-preservation",
          "Workout soreness and recovery",
          "Gifts for birthdays, anniversaries, work celebrations, graduations, Valentine’s Day and other special holidays",
          "Kinks from sleeping, running, or tripping funny",
          "Pregnancy aches",
          "Cleansing and detoxification",
          "Vacation treat (pure self-indulgence)",
          "Gardeners (ohhhh, that weed-pulling…)",
          "Anyone participating in physical fund-raisers: 10Ks, triathlons, etc.",
          "Weekend warriors (be it exercising, driving, or house-painting)",
          "Travelers with jet lag",
          "Anyone who doesn’t feel comfortable walking into a foofy spa (athletes and business people tend to feel very at ease in our professional environment)",
          "Anyone needing skilled attention in a specific area of their body by skilled therapists",
          "A personal massage retreat"
        ]
      },
      {
        heading: "Prices",
        text: "Wellness Massage: $120 per hour, or $110 per hour at the senior rate (65+). To be very clear: we do not bill any health insurance."
      }
    ],
    source: ""
  }
};

/* Shown at the bottom of every pop-up (same wording as the footer note). */
window.SERVICE_INFO_NOTE =
  "Our services support wellness and movement and do not replace medical diagnosis or treatment. Please consult your doctor about medical conditions.";

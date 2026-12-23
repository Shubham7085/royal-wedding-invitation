export const wedding = {
  bride: "Nitu",
  groom: "Shubham",
  dateLabel: "14 February 2027",
  dateISO: process.env.NEXT_PUBLIC_WEDDING_DATE || "2027-02-14T10:00:00+05:30",
  city: "Patna, Bihar",
  venue: "The Royal Celebration",
  address: "Add your complete wedding venue address here",
  mapsUrl: "https://maps.google.com/",
  invitation:
    "With the blessings of our families, we joyfully invite you to celebrate the beginning of our forever. Your presence and blessings will make our celebration even more special.",
  familyBride: "Bride's family",
  familyGroom: "Groom's family",
  musicPath: "/music/wedding-melody.mp3",
  events: [
    { name: "Haldi", date: "Add date", time: "Add time", venue: "Add venue", description: "A day painted in sunshine, laughter and marigold hues.", symbol: "✿" },
    { name: "Mehendi", date: "Add date", time: "Add time", venue: "Add venue", description: "An evening of intricate patterns, music and memories.", symbol: "❋" },
    { name: "Sangeet", date: "Add date", time: "Add time", venue: "Add venue", description: "Let's celebrate love with music, dance and joy.", symbol: "♫" },
    { name: "Wedding", date: "14 February 2027", time: "Add time", venue: "Add venue", description: "The beginning of our happily ever after.", symbol: "♡" }
  ],
  gallery: [
    { src: "/images/gallery-1.svg", caption: "A beautiful beginning" },
    { src: "/images/gallery-2.svg", caption: "A moment to remember" },
    { src: "/images/gallery-3.svg", caption: "Together, always" },
    { src: "/images/gallery-4.svg", caption: "Our forever story" }
  ]
};

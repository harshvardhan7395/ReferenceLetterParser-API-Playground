module.exports = {
  candidate: {
    name: "Thomas Müller",
    employer: "Muster GmbH",
    role: "Software Engineer",
    dates: { start: "2019-03-01", end: "2023-11-30" }
  },
  overall_grade: 2,
  phrases: [
    {
      text: "stets zu unserer vollsten Zufriedenheit",
      category: "performance",
      grade: 1,
      position: { start: 142, end: 189 },
      explanation: "Top grade (1/5) — implies exceptional, unreserved performance with no qualifications."
    },
    {
      text: "er hat sich stets kollegial verhalten",
      category: "conduct",
      grade: 1,
      position: { start: 210, end: 248 },
      explanation: "Grade 1 conduct — consistently professional and cooperative with colleagues and superiors."
    },
    {
      text: "wir bedauern sein Ausscheiden sehr",
      category: "closing",
      grade: 1,
      position: { start: 340, end: 375 },
      explanation: "Strong positive closing — employer explicitly regrets the departure, signaling high value."
    },
    {
      text: "wünschen ihm für seinen weiteren beruflichen und privaten Lebensweg alles Gute",
      category: "closing",
      grade: 2,
      position: { start: 376, end: 455 },
      explanation: "Grade 2 closing — positive but missing 'weiterhin viel Erfolg' which would push this to grade 1."
    }
  ],
  anomalies: [
    "Leadership section omitted — may indicate limited managerial responsibility during tenure"
  ]
}

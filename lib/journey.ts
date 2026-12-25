// lib/journey.ts  (content for the nine enclosures; meanings paraphrased, not quoted)
export const GATES = [
  { k: "Manas", s: "Enter through feeling", d: "the feeling mind" },
  { k: "Buddhi", s: "Enter through thought", d: "discernment" },
  { k: "Ahamkara", s: "Enter through self-image", d: "sense of self" },
  { k: "Chitta", s: "Enter through memory", d: "stored patterns" },
] as const;

export const ENCLOSURES = [
  { n: 1, sanskrit: "Trailokya Mohana", title: "What holds your attention", meaning: "The outer world enchants, and many rest here for a long time.", question: "What do you reach for when you want to feel okay?" },
  { n: 2, sanskrit: "Sarvasaparipuraka", title: "What you want", meaning: "Desires arise, and they get fulfilled.", question: "What do you want that you rarely say out loud?" },
  { n: 3, sanskrit: "Sarvasankshobhana", title: "Where you feel restless", meaning: "Fulfilment leaves unrest, and that unrest pulls you inward.", question: "After you get what you wanted, what restlessness follows?" },
  { n: 4, sanskrit: "Sarvasaubhagyadayaka", title: "What is already good", meaning: "Auspiciousness: what is already good starts to be seen.", question: "What is good in your life that you tend to overlook?" },
  { n: 5, sanskrit: "Sarvarthasadhaka", title: "What you are working toward", meaning: "Purposes are accomplished.", question: "Beneath the tasks, what are you really trying to achieve?" },
  { n: 6, sanskrit: "Sarvarakshakara", title: "What you protect", meaning: "Stability comes through protection.", question: "What do you defend most, and what would you hate to have questioned?" },
  { n: 7, sanskrit: "Sarvarogahara", title: "What hurts and needs mending", meaning: "Discord and illness are removed.", question: "Which old hurt keeps showing up in your relationships?" },
  { n: 8, sanskrit: "Sarvasiddhiprada", title: "What you can do", meaning: "Things come to perfection.", question: "What can you do well when you are not afraid of being judged?" },
  { n: 9, sanskrit: "Sarvanandamaya (the bindu)", title: "Who you are at the centre", meaning: "The centre: the original bliss everything began from.", question: "If nothing needed to be proved, who would you be?" },
] as const;
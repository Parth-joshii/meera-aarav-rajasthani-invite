export const WEDDING = {
  groom: "Aarav",
  bride: "Meera",
  dateLabel: "18 February 2027",
  timeLabel: "6 PM",
  dateIso: "2027-02-18T18:00:00+05:30",
  venue: "City Palace lakeside gardens",
  city: "Udaipur, Rajasthan",
};

export const FAMILY_MEMBERS = [
  {
    role: "The Groom",
    name: "Aarav",
    family: "Son of Mr. and Mrs. Rathore",
    home: "Jodhpur",
  },
  {
    role: "The Bride",
    name: "Meera",
    family: "Daughter of Mr. and Mrs. Shekhawat",
    home: "Jaipur",
  },
];

export const CELEBRATIONS = [
  {
    id: "haldi",
    name: "Haldi",
    date: "16 February 2027",
    time: "10 AM",
    text: "A morning of turmeric, marigolds and blessings from the elders.",
    darkText: true,
  },
  {
    id: "mehndi",
    name: "Mehndi",
    date: "16 February 2027",
    time: "4 PM",
    text: "Henna, folk songs and chai in the courtyard as the sun goes down.",
    darkText: false,
  },
  {
    id: "sangeet",
    name: "Sangeet",
    date: "17 February 2027",
    time: "7 PM",
    text: "An evening of ghoomar, dhol and both families on the dance floor.",
    darkText: false,
  },
  {
    id: "pheras",
    name: "Pheras",
    date: "18 February 2027",
    time: "6 PM",
    text: "Seven sacred rounds by the lake as the sun sets over Udaipur.",
    darkText: false,
  },
  {
    id: "reception",
    name: "Reception",
    date: "19 February 2027",
    time: "7:30 PM",
    text: "A royal Rajasthani dinner to celebrate the newlyweds.",
    darkText: false,
  },
];

export function getCountdown(targetDate, now) {
  const diff = Math.max(0, Math.floor((targetDate.getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(diff / 86400),
    hours: Math.floor((diff % 86400) / 3600),
    minutes: Math.floor((diff % 3600) / 60),
    seconds: diff % 60,
  };
}

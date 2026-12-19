import { rentalFaqs } from "./homepageFaqs";

export const parentHousingFaqs = [
  {
    question: "Do bedrooms come with individual locks?",
    answer: "Individual bedroom locks are not supplied as standard.",
  },
  {
    question: "Who cleans the shared spaces?",
    answer: "Residents share the cleaning. Professional common-area cleaning is not provided.",
  },
  {
    question: "Who manages the properties and handles maintenance requests?",
    answer: rentalFaqs.maintenance.answer,
  },
  rentalFaqs.parking,
];

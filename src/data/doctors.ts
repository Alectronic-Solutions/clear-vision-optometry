export type DoctorId = "dr-chen" | "dr-webb";

export interface Doctor {
  id: DoctorId;
  name: string;
  credentials: string;
  focus: string;
  bio: string;
  quote: string;
  /** Public path prefix; append `-400.webp` / `-720.webp`. */
  photo: string;
}

export const doctors: Doctor[] = [
  {
    id: "dr-chen",
    name: "Dr. Sarah Chen",
    credentials: "Optometrist",
    focus: "Children's vision and myopia",
    bio: "Dr. Chen trained in pediatric eye care and has been with Clear Vision since 2015. She brings a meticulous, evidence-based approach to every exam, from first prescriptions to complex contact lens fittings.",
    quote: "A first prescription shapes a child's relationship with the world.",
    photo: "/images/doctors/dr-chen",
  },
  {
    id: "dr-webb",
    name: "Dr. Marcus Webb",
    credentials: "Optometrist",
    focus: "Glaucoma and eye disease",
    bio: "Dr. Webb spent four years in a hospital-based practice before joining Clear Vision in 2018. He specializes in detecting and managing early-stage glaucoma, dry eye, and diabetic retinopathy.",
    quote: "Most glaucoma damage is preventable. Detection timing is everything.",
    photo: "/images/doctors/dr-webb",
  },
];

export function getDoctor(id: DoctorId) {
  return doctors.find((d) => d.id === id)!;
}

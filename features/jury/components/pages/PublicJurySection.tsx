import { getPublicJuryMembers } from "@/features/jury/server/queries";
import JuryActiveMembers from "./JuryActiveMembers";

const guestJuror = {
  id: "fatmansa-gulieva",
  fullName: "Fatmansa Gulieva",
  profilePhotoSrc: "/images/jury/fatmansa-gulieva.jpg",
  bio: "Expert in aesthetic cosmetology, body contouring, and integrative wellness. Creator of the HABI-Method, winner of the 2025 National Award “Trends in Health and Medicine,” honorary member and expert of the BRICS Health Coalition, and jury member of the Eurasian Beauty Awards 2025. Author of scientific publications and professional training programs.",
  judgingCategory: "Body, Wellness & Nutrition",
  nominations: [
    "Body Transformation",
    "Anti-Cellulite Treatment",
    "Nutrition & Diet Correction",
  ],
};

export default async function PublicJurySection() {
  const members = await getPublicJuryMembers();
  const juryMembers = [
    guestJuror,
    ...members.filter(
      (member) => member.fullName.trim().toLowerCase() !== guestJuror.fullName.toLowerCase()
    ),
  ];

  return <JuryActiveMembers juryMembers={juryMembers} />;
}

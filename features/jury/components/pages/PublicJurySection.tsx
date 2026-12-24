import { getPublicJuryMembers } from "@/features/jury/server/queries";
import JuryActiveMembers from "./JuryActiveMembers";

const guestJuror = {
  id: "fatmansa-gulieva",
  fullName: "Fatmansa Gulieva",
  profilePhotoSrc: "/images/jury/fatmansa-gulieva.jpg",
  professionalTitle: "Expert in aesthetic cosmetology, body contouring, and integrative wellness",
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

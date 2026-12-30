import { profile } from "@/data/portfolio";

const Photo = ({ className }: { className: string }) => (
  <span className={`block shrink-0 overflow-hidden ${className}`}>
    <img
      src={profile.photo}
      alt="Ajay Makwana"
      width={772}
      height={1002}
      className="h-full w-full scale-110 object-cover object-[50%_30%]"
    />
  </span>
);

export default Photo;

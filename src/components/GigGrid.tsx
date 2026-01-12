import { Gig } from "@/lib/types";
import GigCard from "./GigCard";

export default function GigGrid({ gigs }: { gigs: Gig[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {gigs.map((g, idx) => (
        <GigCard key={(g.id ?? g.maCongViec ?? idx).toString()} gig={g} />
      ))}
    </div>
  );
}

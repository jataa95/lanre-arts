import Reveal from "@/components/Reveal";
import JournalGrid from "@/components/JournalGrid";
import { journal } from "@/data/site";

export const metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <div className="px-4 pb-[16vh] pt-28 md:px-1.5">
      <Reveal className="md:px-3.5">
        <h1 className="serif-display text-[clamp(4rem,14vw,16rem)]">
          Jour<em>nal</em>
        </h1>
        <p className="mt-4 max-w-md text-mute">Reflections, process and new work from the studio.</p>
      </Reveal>
      <div className="mt-14">
        <JournalGrid posts={journal} />
      </div>
    </div>
  );
}

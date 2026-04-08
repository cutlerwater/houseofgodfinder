import Link from "next/link";
import Badge from "@/components/Badge";
import type { Church } from "@/lib/churches";

type ChurchCardProps = {
    church: Church;
};

export default function ChurchCard({ church }: ChurchCardProps) {
    return (
        <Link
            href={`/churches/${church.slug}`}
            className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-amber-400/40 hover:bg-white/10"
        >
            <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-white">{church.name}</h2>
                    <p className="text-sm text-neutral-300">
                        {church.city}, {church.state}
                    </p>
                </div>
            </div>

            <p className="mb-4 text-sm leading-6 text-neutral-300">
                {church.description}
            </p>

            <div className="mb-4 flex flex-wrap gap-2">
                {church.isChristianChurch && <Badge>Christian Church</Badge>}
                {church.isJewishSynogogue && <Badge>Jewish Synogogue</Badge>}
                {church.isMuslimMosque && <Badge>Muslim Mosque</Badge>}
            </div>

            <div className="space-y-1 text-sm text-neutral-400">
                <p>{church.address}</p>
                <p>{church.phone}</p>
            </div>
        </Link>
    );
}
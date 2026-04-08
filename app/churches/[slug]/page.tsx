import Badge from "@/components/Badge";
import { churches } from "@/lib/churches";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ChurchDetailPage({ params }: Props) {
    const { slug } = await params;
    const church = churches.find((item) => item.slug === slug);

    if (!church) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-neutral-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-4xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                    Church Profile
                </p>

                <h1 className="text-4xl font-bold">{church.name}</h1>

                <p className="mt-3 text-lg text-neutral-300">
                    {church.city}, {church.state}
                </p>

                <p className="mt-6 max-w-3xl text-neutral-300 leading-7">
                    {church.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {church.isChristianChurch && <Badge>Is Christian Church</Badge>}
                    {church.isJewishSynogogue && <Badge>Is Jewish Synogogue</Badge>}
                    {church.isMuslimMosque && <Badge>Is Muslim Mosque</Badge>}
                </div>

                <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Details</h2>
                    <div className="space-y-3 text-neutral-300">
                        <p>
                            <span className="font-semibold text-white">Address:</span>{" "}
                            {church.address}
                        </p>
                        <p>
                            <span className="font-semibold text-white">Phone:</span>{" "}
                            {church.phone}
                        </p>
                        <p>
                            <span className="font-semibold text-white">ZIP:</span> {church.zip}
                        </p>
                        {church.website && (
                            <p>
                                <span className="font-semibold text-white">Website:</span>{" "}
                                <a
                                    href={church.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-amber-300 underline underline-offset-4"
                                >
                                    Visit website
                                </a>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
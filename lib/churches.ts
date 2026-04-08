export type Church = {
    id: string;
    slug: string;
    name: string;
    city: string;
    state: string;
    zip: string;
    address: string;
    phone: string;
    website?: string;
    isChristianChurch: boolean;
    isJewishSynogogue: boolean;
    isMuslimMosque: boolean;
    description: string;
};

export const churches: Church[] = [
    {
        id: "1",
        slug: "calvary-united-methodist-annapolis",
        name: "Calvary United Methodist Church - Annapolis",
        city: "Annapolis",
        state: "MD",
        zip: "21401",
        address: "301 Rowe Blvd, Annapolis, MD 21401",
        phone: "410) 268-1776",
        website: "http://calumc.org",
        isChristianChurch: true,
        isJewishSynogogue: false,
        isMuslimMosque: false,
        description:
            "Through online and in-person services, meaningful programs, and a dedication to empathy and compassion, Calvary seeks to make a positive impact in the Annapolis area and beyond.",
    },
];
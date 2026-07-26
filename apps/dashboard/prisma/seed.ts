import { prisma } from "@/src/db/prisma"

async function main() {
    await prisma.suite.createMany({
        data: [
            {
                name: "La Fortaleza",
                code: "LF-101",
                capacity: 2,
                nightlyRate: 850,
            },
            {
                name: "El Bastion",
                code: "EB-102",
                capacity: 4,
                nightlyRate: 900,
            },
            {
                name: "La Atalaya",
                code: "LA-103",
                capacity: 4,
                nightlyRate: 980,
            },
            {
                name: "Los Vigias",
                code: "LV-104",
                capacity: 2,
                nightlyRate: 1100,
            },
        ],
    });

    await prisma.guest.createMany({
        data: [
            {
                firstName: "Sofia",
                lastName: "Chen",
                segment: "VIP",
                pastStays: 12,
                lastVisit: new Date("2026-05-15"),
                notes: "Prefers ocean-view suites",
            },
            {
                firstName: "Klaus",
                lastName: "Werner",
                segment: "CORPORATE",
                pastStays: 4,
                lastVisit: new Date("2026-06-10"),
                notes: "Early check-in requests",
            },
            {
                firstName: "Olivia",
                lastName: "Reid",
                segment: "LEISURE",
                pastStays: 7,
                lastVisit: new Date("2026-04-20"),
                notes: "Wellness package interest",
            },
        ],
    });
}

main()
    .then(() => prisma.$disconnect())
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
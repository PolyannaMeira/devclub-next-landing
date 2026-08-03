export function SectionHeader({
    title,
    description,
}: {
    title: string;
    description?: string;
}) {
    return (
        <div className="mx-auto max-w-2xl text-center">
            <h2
                className="mt-4 text-4xl font-bold tracking-tight md:text-6xl"
                style={{ textShadow: "0 0 40px #5300C2, 0 0 70px #5300C280" }}
            >{title}</h2>
            {description && <p className="mt-4 text-muted-foreground">{description}</p>}
        </div>
    );
}

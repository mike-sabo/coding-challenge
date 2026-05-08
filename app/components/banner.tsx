export interface BannerProps {
    text: string;
    subtext: string;
}

export default function Banner({ text, subtext }: BannerProps) {
    return (
        <section className="w-auto text-center p-20 md:p-30 lg:p-40 bg-yellow-50 mb-4 md:mb-6 lg:mb-8 drop-shadow-md">
            <p className="text-2xl md:text-3xl lg:text-4xl uppercase font-bold">
                {text}
            </p>
            <p>{subtext}</p>
        </section>
    );
}

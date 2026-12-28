import { useId } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "./-home/Hero";
import { Partners } from "./-home/Partners";
import { InAction } from "./-home/InAction";
import { Features } from "./-home/Features";
import { Testimonials } from "./-home/Testimonials";
import { Highlights } from "./-home/Highlights";

export const Route = createFileRoute("/_app/")({
    component: Home
});

function Home() {
    const testimonialsSectionId = `testimonials-${useId()}`;

    return (
        <>
            <Hero />
            <Partners testimonialsSectionId={testimonialsSectionId} />
            <InAction />
            <Features />
            <Testimonials id={testimonialsSectionId} />
            <Highlights />
        </>
    );
}

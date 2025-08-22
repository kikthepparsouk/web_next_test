import Image from "next/image";
import AboutImage0 from "@/public/about-0.gif";
import AboutImage1 from "@/public/about-1.gif";
import AboutImage2 from "@/public/about-2.gif"; 
import { cn } from "@/lib/utils";

export default function About() {
  const abouts = [
    {
      title: "We are a Laos-based IT startup aiming for the global market.",
      subTitle: "IT Specialized Company Based in Laos",
      description:
        "We are targeting not only the local market in Laos but also neighboring Southeast Asian countries and the Northeast Asian market, including South Korea.",
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/hd/5eeea355389655.59822ff824b72.gif",
    },
    {
      title: "We can provide anything related to IT for our customers.",
      subTitle: "Anything related to IT that our customers need and desire.",
      description:
        "We provide comprehensive outsourcing development services in the IT sector as well as consulting on IT business.",
      image: "https://media.giphy.com/media/llmF828EH1ES9QeY18/giphy.gif",
    },
    {
      title: "We are also developing and operating our own IT services.",
      subTitle: "Bringing various IT services to Lao society",
      description:
        "We develop and implement IT services utilizing various technologies and operate them within Lao society.",
      image: "https://media1.giphy.com/media/VRhsYYBw8AE36/giphy.gif",
    },
  ];

  return (
    <div className="flex flex-col py-20 gap-20 scroll-mt-10" id="about">
      {abouts.map((about, index) => (
        <section
          key={index}
          className={cn(
            index % 2 === 1 && "flex-row-reverse",
            "flex flex-row items-center justify-center gap-20"
          )}
        >
          <div className="w-full max-w-2xl text-left">
            <p className="text-3xl font-semibold text-blue-700 mb-6">
              {about.subTitle}
            </p>
            <h1 className="text-black text-6xl font-bold mb-8">
              {about.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{about.description}</p>
          </div>
          <div className="relative w-96 h-96">
            <img
              src={about.image}
              alt="about-image"
              className="object-cover w-full h-full rounded"
            />
          </div>
        </section>
      ))}
    </div>
  );
}

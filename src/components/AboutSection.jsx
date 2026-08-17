import { getAboutData } from "@/services/portfolioService";

export default async function AboutSection() {
  const data = await getAboutData();

  return (
    <section className="py-20 px-6 relative" id="about">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden h-96 w-full">
            <div
              className="w-full h-full bg-cover bg-center transition-transform hover:scale-105 duration-700"
              title="Abstract code"
              style={{ backgroundImage: `url('${data.aboutImage}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-60"></div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white relative pb-4 mb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-primary-gradient after:rounded-full">
              About Me
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              {data.aboutDescription1}
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              {data.aboutDescription2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

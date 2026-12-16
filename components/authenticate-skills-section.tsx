import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 space-y-24">

        {/* First Row */}
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="/images/homepage/skills_1.png"
              alt="Skill Assessment"
              width={260}
              height={380}
              className="rounded-xl shadow-xl rotate-[-8deg] hover:rotate-0 transition-all duration-500"
            />
          </div>

          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#00418d] mb-6">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700 text-lg leading-8">
              SkillKwiz seeks to benchmark people's skills in their chosen
              profession. We conduct skill testing in secure centers with
              candidate authentication. The skill reports will be available
              to you, so you no longer have to conduct technical interviews.
            </p>
          </div>

          <div className="flex justify-center">
            <Image
              src="/images/homepage/skills_2.png"
              alt="Professional Working"
              width={260}
              height={380}
              className="rounded-xl shadow-xl rotate-[8deg] hover:rotate-0 transition-all duration-500"
            />
          </div>
        </div>

        {/* Second Row */}
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="/images/homepage/skills_3.png"
              alt="Professional Learning"
              width={260}
              height={380}
              className="rounded-xl shadow-xl rotate-[-8deg] hover:rotate-0 transition-all duration-500"
            />
          </div>

          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#00418d] mb-6">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700 text-lg leading-8">
              SkillKwiz ensures professionals are evaluated accurately in
              their chosen fields. Our secure testing centers provide
              authenticated skill assessments, giving you instant access
              to verified reports and reducing lengthy technical interviews.
            </p>
          </div>

          <div className="flex justify-center">
            <Image
              src="/images/homepage/skills_4.png"
              alt="Business Professional"
              width={260}
              height={380}
              className="rounded-xl shadow-xl rotate-[8deg] hover:rotate-0 transition-all duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
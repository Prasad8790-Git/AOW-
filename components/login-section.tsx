import Image from "next/image";

export default function LoginSection() {
  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

          {/* Left Side */}
          <div className="w-full md:w-1/2 bg-white p-10 flex flex-col justify-center items-center">

            <Image
              src="/images/homepage/skills_1.png"
              alt="Skill Verification"
              width={420}
              height={420}
              priority
              className="object-contain"
            />

            <h2 className="text-3xl font-bold text-[#00418d] text-center mt-6">
              Verify Skills With Confidence
            </h2>

            <p className="text-center text-gray-600 leading-7 mt-4 max-w-md">
              Conduct secure online assessments, validate candidate
              skills, and receive authenticated reports instantly
              through SkillKwiz.
            </p>

            <div className="mt-8 space-y-3 text-[#00418d] font-medium">
              <p>✓ Secure Skill Assessments</p>
              <p>✓ Candidate Authentication</p>
              <p>✓ Instant Result Reports</p>
              <p>✓ Better Hiring Decisions</p>
            </div>
          </div>

          {/* Right Side Login Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">

              <h2 className="text-2xl font-bold text-white mb-6">
                Sign in to SkillKwiz
              </h2>

              <form className="space-y-4">

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-gray-100 p-3 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-gray-100 p-3 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <div className="flex items-center justify-between text-white text-sm">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                    />
                    Remember me
                  </label>

                  <a
                    href="#"
                    className="hover:underline"
                  >
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white py-3 rounded-md font-semibold hover:bg-pink-600 transition"
                >
                  Sign In
                </button>

                {/* Signup */}
                <div className="text-center">
                  <span className="text-gray-200 text-sm">
                    Don't have an account?
                  </span>

                  <a
                    href="/signup"
                    className="ml-2 text-[#ffd54f] font-semibold hover:underline"
                  >
                    Sign Up
                  </a>
                </div>

                {/* Social Login */}
                <div className="pt-4 text-center">
                  <p className="text-gray-200 mb-4">
                    ── Or continue with ──
                  </p>

                  <div className="flex justify-center gap-4">
                    <button
                      type="button"
                      className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
                    >
                      G
                    </button>

                    <button
                      type="button"
                      className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
                    >
                      
                    </button>
                  </div>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
const TrustedCompanies = () => {
  return (
    <section className="w-full bg-[#0D0D0D] border-l border-r border-b border-[#262626] py-16">

      {/* Trusted Text Box */}
      <div className="flex justify-center mb-12">
        <div className="bg-neutral-900/80 border border-neutral-700 text-neutral-300 
                        rounded-full px-6 py-2 text-sm shadow-md">
          Trusted By 250+ Companies
        </div>
      </div>

      {/* Logo Row */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 place-items-center px-6">

        <img src="/public/Home/home2 (2).png" alt="Zapier" className="h-8 opacity-90 hover:opacity-100 transition" />

        <img src="/public/Home/home3.png" alt="Spotify" className="h-8 opacity-80 hover:opacity-100 transition" />

        <img src="/public/Home/home7.png" alt="Zoom" className="h-8 opacity-80 hover:opacity-100 transition" />

        <img src="/public/Home/home4.png" alt="Slack" className="h-8 opacity-80 hover:opacity-100 transition" />

        <img src="/public/Home/home5.png" alt="Amazon" className="h-8 opacity-80 hover:opacity-100 transition" />

        <img src="/public/Home/home6.png" alt="Adobe" className="h-8 opacity-80 hover:opacity-100 transition" />

      </div>
    </section>
  );
};

export default TrustedCompanies;

"use client";

export default function Partners() {
  const partners = [
    { name: "Google", text: "Google", color: "text-slate-400 hover:text-red-500" },
    { name: "Microsoft", text: "Microsoft", color: "text-slate-400 hover:text-blue-500" },
    { name: "Amazon", text: "Amazon", color: "text-slate-400 hover:text-amber-500" },
    { name: "Salesforce", text: "Salesforce", color: "text-slate-400 hover:text-cyan-500" },
    { name: "Deloitte", text: "Deloitte.", color: "text-slate-400 hover:text-green-600" },
    { name: "PwC", text: "pwc", color: "text-slate-400 hover:text-orange-600" },
  ];

  return (
    <section id="clients" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Proven Partnerships
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Trusted by Leaders at Scale
          </h2>
        </div>

        {/* Logos slider / list */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:mt-10">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className={`flex items-center justify-center font-mono text-xl font-extrabold tracking-tight transition-colors duration-300 ${partner.color}`}
            >
              {partner.name === "Google" && (
                <span className="flex items-center gap-1">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-yellow-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </span>
              )}
              {partner.name !== "Google" && <span>{partner.text}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

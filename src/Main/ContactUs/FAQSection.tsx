import { useState } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      id: "01",
      question: "What services does SquareUp provide?",
      answer:
        "SquareUp offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.",
    },
    {
      id: "02",
      question: "How can SquareUp help my business?",
      answer: "",
    },
    {
      id: "03",
      question: "What industries does SquareUp work with?",
      answer: "",
    },
    {
      id: "04",
      question: "How long does it take to complete a project with SquareUp?",
      answer: "",
    },
    {
      id: "05",
      question:
        "Do you offer ongoing support and maintenance after the project is completed?",
      answer: "",
    },
    {
      id: "06",
      question: "Can you work with existing design or development frameworks?",
      answer: "",
    },
    {
      id: "07",
      question: "How involved will I be in the project development process?",
      answer: "",
    },
    {
      id: "08",
      question:
        "Can you help with website or app maintenance and updates?",
      answer: "",
    },
  ];

  return (
    <section className="relative w-full bg-black text-white border-l border-r border-b border-[#262626]">
      
      {/* ---------------- TOP WAVE BACKGROUND ---------------- */}
      <div className="relative w-full h-[220px] overflow-hidden">
        <img
          src="/Home/career.png"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-lighten"
          alt="wave background"
        />

        {/* <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: "url('/grid.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "auto",
          }}
        ></div> */}

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-300 text-sm md:text-base">
            Still you have any questions? Contact our Team via hello@squareup.com
          </p>
        </div>
      </div>

      {/* ---------------- FAQ GRID ---------------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={faq.id}
              className={`
                pb-10 transition-all duration-300
                ${index % 2 === 0 ? "md:border-r border-[#1e1e1e] md:pr-10" : "md:pl-10"}
                ${index < 6 ? "border-b border-[#1e1e1e]" : ""}
                ${isOpen ? "bg-[#0f0f0f] border-l-2 border-lime-400" : ""}
              `}
            >
              <div className="flex items-start gap-4 justify-between">
                
                {/* Number Badge */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-neutral-900 border border-neutral-700 rounded-md flex items-center justify-center">
                    <span
                      className={`font-semibold transition-colors ${
                        isOpen ? "text-lime-400" : "text-neutral-400"
                      }`}
                    >
                      {faq.id}
                    </span>
                  </div>

                  {/* Question */}
                  <h3
                    className={`
                      text-md md:text-lg font-medium max-w-[300px] transition-colors
                      ${isOpen ? "text-lime-300" : "text-white"}
                    `}
                  >
                    {faq.question}
                  </h3>
                </div>

                {/* Toggle button */}
                <button
                  className={`
                    text-2xl transition-colors
                    ${isOpen ? "text-lime-400" : "text-neutral-300"}
                  `}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  {isOpen ? "×" : "+"}
                </button>
              </div>

              {/* Answer */}
              {isOpen && faq.answer && (
                <p className="text-neutral-300 leading-relaxed mt-4 max-w-lg pl-[72px]">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default FAQSection;

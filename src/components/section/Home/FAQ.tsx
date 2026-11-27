"use client";

import React, { useState } from "react";
import FaqItem from "@/components/ui/FaqItem";



const FAQ_IDS = [
  {
    q: "What is the best time to visit Morocco for a holiday?",
    a: "The best time to visit Morocco is during spring (March to May) and autumn (September to November), when temperatures are comfortable for sightseeing, Marrakech city tours, Atlas Mountains excursions, and Sahara Desert trips. Summer is suitable for coastal destinations, while winter offers cooler days and cold nights in the desert and mountains.",
  },
  {
    q: "Is Morocco safe for tourists visiting Marrakech and the Sahara Desert?",
    a: "Yes, Morocco is generally a safe destination for international tourists, including visitors to Marrakech, Fes, Casablanca, and the Sahara Desert. Travelers should take normal precautions in crowded areas, agree on taxi fares in advance, and choose reputable local guides and tour operators. For desert excursions, booking with an experienced local operator helps ensure reliable transportation and a well-organized experience.",
  },
  {
    q: "Do tourists need a visa to visit Morocco?",
    a: "Visa requirements for Morocco depend on your nationality. Citizens of many countries, including the United States, United Kingdom, and European Union countries, can visit Morocco visa-free for tourism stays of up to 90 days. Other nationalities may need a visa or an electronic travel authorization. Always check the latest requirements with the Moroccan authorities or your nearest Moroccan embassy before departure.",
  },
  {
    q: "How many days should I spend in Marrakech, Morocco?",
    a: "A stay of 3 to 4 days in Marrakech is ideal for exploring the Medina, Jemaa el-Fna Square, Bahia Palace, Majorelle Garden, and traditional souks. With 5 to 7 days, travelers can also enjoy day trips to the Atlas Mountains, Ourika Valley, or Agafay Desert. If you want to explore the Sahara Desert, consider a 3-day or longer desert tour from Marrakech.",
  },
  {
    q: "What are the best day trips and excursions from Marrakech?",
    a: "The best day trips from Marrakech include the Atlas Mountains and Imlil, Ourika Valley, Essaouira, Ouzoud Waterfalls, and Agafay Desert. These excursions offer different experiences, from Berber villages and mountain scenery to Atlantic beaches and desert landscapes. Most destinations can be visited on a full-day guided excursion from Marrakech.",
  },
  {
    q: "Can I visit the Sahara Desert from Marrakech?",
    a: "Yes, you can visit the Sahara Desert from Marrakech through organized multi-day desert tours. The most popular option is a 3-day Marrakech to Merzouga tour, including the High Atlas Mountains, Ait Ben Haddou, Dades Valley, and a camel ride to a Sahara desert camp in Erg Chebbi. Longer 4-day and 5-day itineraries allow more time to explore southern Morocco and enjoy the desert landscapes.",
  },
];




function FAQ(): React.JSX.Element {
    
  const [openId, setOpenId] = useState<string | null>("");

  return (
    <section
      className="bg-background px-4 py-4 text-foreground sm:px-6 lg:px-8 lg:py-12" aria-labelledby="faq-title">
      <div className="mx-auto max-w-6xl">
       

        <div className="text-center">
          <h2
            id="faq-title"
            className="mt-3 text-2xl font-extrabold leading-[1.15] tracking-tight text-heading sm:text-3xl lg:text-4xl"
          >
            Frequently Asked Questions
            <span className="text-gold-soft">  About Morocco</span>
          </h2>
        </div>

    
    
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {FAQ_IDS.map((faqId) => (
            <div key={faqId.a} className="h-fit">
              <FaqItem
                question={faqId.q}
                answer={faqId.a}
                isOpen={openId === faqId.a}
                onClick={() => setOpenId(openId === faqId.a ? null : faqId.a)}
              />
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
}

export default FAQ;

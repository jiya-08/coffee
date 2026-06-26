import React, { useState } from 'react';
import { Sliders, Timer, Info, Coffee, Flame, ChevronRight } from 'lucide-react';

export default function BrewGuide() {
  const [activeBrew, setActiveBrew] = useState('frenchpress');

  const brewMethods = [
    { id: 'frenchpress', label: 'French Press' },
    { id: 'pourover', label: 'Pour Over' },
    { id: 'southindian', label: 'South Indian Filter' },
    { id: 'coldbrew', label: 'Cold Brew' }
  ];

  const guideDetails = {
    frenchpress: {
      title: 'French Press',
      desc: 'A classic immersion method that produces a heavy-bodied, rich cup of coffee. The metal mesh filter allows natural oils and fine particles to pass through, creating unparalleled depth.',
      grind: 'Coarse (Like Sea Salt)',
      ratio: '1:15 (30g Coffee to 450g Water)',
      temp: '93°C / 200°F',
      time: '4:00 Mins',
      steps: [
        'Preheat your French Press beaker with hot water, then discard the water.',
        'Add 30g of coarsely ground coffee to the beaker.',
        'Gently pour 450g of hot water, ensuring all grounds are fully saturated.',
        'Place the plunger lid on top (do not plunge yet) to trap heat. Let it steep for 4 minutes.',
        'At the 4-minute mark, slowly and evenly press the plunger down.',
        'Decant the brewed coffee immediately into cups or a carafe to stop the extraction process.'
      ]
    },
    pourover: {
      title: 'Pour Over (V60)',
      desc: 'A filtration method that highlights clean, bright acidity and intricate floral or fruity flavor notes. The paper filter traps sediment and oils, yielding a sparkling clear body.',
      grind: 'Medium-Fine (Like Table Salt)',
      ratio: '1:16 (15g Coffee to 240g Water)',
      temp: '91°C / 196°F',
      time: '3:00 Mins',
      steps: [
        'Place your paper filter in the V60 dripper and rinse it with hot water to remove any paper taste.',
        'Add 15g of medium-fine coffee and tap to flatten the bed.',
        'Pour 40g of water to wet the grounds. Let it "bloom" for 30-45 seconds (you will see bubbles release carbon dioxide).',
        'Pour the remaining water in slow, circular motions, avoiding the very edges of the filter paper.',
        'Maintain a steady water level, finishing the pour by 2 minutes and 15 seconds.',
        'Allow the remaining water to draw down fully. The total brew time should be around 3 minutes.'
      ]
    },
    southindian: {
      title: 'South Indian Filter',
      desc: 'A traditional gravity-drip extraction method popular in Southern India. Slow percolation through a brass or steel cylinder yields a highly concentrated, thick chicory decoction meant to be mixed with frothy hot milk.',
      grind: 'Fine-Medium (Slightly coarser than Espresso)',
      ratio: '1:3 (20g Coffee to 60g Water)',
      temp: '96°C / 205°F',
      time: '15-20 Mins',
      steps: [
        'Assemble the two-tier metal filter. Add 20g of Kofyca Agglo 70:30 coffee powder to the top chamber.',
        'Gently place the plunger disc on top of the powder bed (do not press down too hard).',
        'Boil 60g of water. Slowly pour it into the top chamber over the plunger disc.',
        'Close the lid and allow the hot water to slowly percolate through the powder. This will take 15 to 20 minutes.',
        'The thick, dark decoction will collect in the lower container.',
        'Pour 2-3 tablespoons of this decoction into a cup, add hot frothed milk and sugar, and pour back and forth between two cups to create a rich froth.'
      ]
    },
    coldbrew: {
      title: 'Cold Brew',
      desc: 'A cold water immersion steep that extracts sweetness and body while minimizing bitterness and acidity. The result is a smooth, chocolatey concentrate that keeps well in the fridge.',
      grind: 'Extra Coarse (Like Breadcrumbs)',
      ratio: '1:8 (50g Coffee to 400g Water)',
      temp: 'Room Temp / Cold Water',
      time: '16-20 Hours',
      steps: [
        'Add 50g of extra coarse coffee grounds to your brewing jar.',
        'Pour 400g of cold, filtered water over the grounds.',
        'Stir gently with a spoon to ensure all coffee is wet.',
        'Seal the jar airtight and place in the refrigerator for 16 to 20 hours.',
        'After steeping, filter the mixture through a fine mesh strainer to remove large grounds.',
        'Filter the remaining liquid once more through a paper coffee filter for a clean cup.',
        'Store the resulting concentrate in the fridge. Dilute 1:1 with water or milk and enjoy over ice.'
      ]
    }
  };

  const active = guideDetails[activeBrew];

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16 relative">
        <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Educational Barista Craft</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-black mt-2 text-coffee">Brewing Guide</h1>
        <div className="w-16 h-0.5 bg-[#C9A227] mx-auto mt-4" />
        <p className="text-sm text-coffee/60 mt-4 max-w-md mx-auto leading-relaxed">
          Master the extraction methods of luxury coffee. Explore step-by-step guidelines compiled by our head Q-Graders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Navigation Tabs (3 columns) */}
        <aside className="lg:col-span-3 flex flex-col space-y-2 bg-[#FFF9F5] border border-coffee/5 p-5 rounded-2xl h-fit shadow-sm">
          <span className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold mb-3 block px-4">Brewing Methods</span>
          {brewMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setActiveBrew(method.id)}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeBrew === method.id
                  ? 'bg-[#D91F1F] text-white shadow-md'
                  : 'text-coffee/70 hover:bg-white hover:text-coffee border border-transparent hover:border-coffee/5'
              }`}
            >
              <Coffee className="w-4 h-4 flex-shrink-0" />
              <span>{method.label}</span>
            </button>
          ))}
        </aside>

        {/* Instructions Body (9 columns) */}
        <main className="lg:col-span-9 bg-cream border border-coffee/5 p-6 md:p-8 rounded-2xl shadow-sm">
          
          {/* Method Info */}
          <div className="border-b border-coffee/10 pb-6 mb-8">
            <h2 className="font-playfair text-2xl md:text-3xl font-black text-coffee tracking-wide">
              {active.title}
            </h2>
            <p className="text-sm text-coffee/70 leading-relaxed mt-3 max-w-2xl">
              {active.desc}
            </p>
          </div>

          {/* Parameters Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 text-xs text-coffee/80 bg-white p-6 rounded-xl border border-coffee/10 shadow-inner">
            <div className="flex items-center space-x-3">
              <Sliders className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
              <div>
                <span className="text-[10px] text-coffee/40 uppercase tracking-widest block">Grind Size</span>
                <strong className="text-coffee">{active.grind}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Coffee className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
              <div>
                <span className="text-[10px] text-coffee/40 uppercase tracking-widest block">Ratio</span>
                <strong className="text-coffee">{active.ratio}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Flame className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
              <div>
                <span className="text-[10px] text-coffee/40 uppercase tracking-widest block">Water Temp</span>
                <strong className="text-coffee">{active.temp}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Timer className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
              <div>
                <span className="text-[10px] text-coffee/40 uppercase tracking-widest block">Steep Time</span>
                <strong className="text-coffee">{active.time}</strong>
              </div>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-[#C9A227] font-bold mb-4">Step-by-Step Directions</h3>
            {active.steps.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                {/* Number bullet */}
                <div className="w-6 h-6 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs text-coffee/85 leading-relaxed pt-0.5">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Safety/Barista tip */}
          <div className="flex items-start space-x-3 bg-[#C9A227]/5 border border-[#C9A227]/25 p-4 rounded-xl mt-12 text-xs leading-relaxed text-coffee/80">
            <Info className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
            <p>
              <strong>Barista Tip:</strong> Water quality makes up 98% of your brewed cup. Always use filtered water rather than tap water to prevent chlorine tastes from masking the coffee’s delicate volatiles.
            </p>
          </div>

        </main>

      </div>
    </div>
  );
}

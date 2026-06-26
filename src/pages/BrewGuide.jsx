import React, { useState } from 'react';
import { Coffee, Flame, Sliders, Timer, Check, Info } from 'lucide-react';

export default function BrewGuide() {
  const [activeBrew, setActiveBrew] = useState('frenchpress');

  const brewMethods = [
    { id: 'frenchpress', label: 'French Press' },
    { id: 'espresso', label: 'Espresso' },
    { id: 'pourover', label: 'Pour Over' },
    { id: 'aeropress', label: 'AeroPress' },
    { id: 'coldbrew', label: 'Cold Brew' }
  ];

  const guideDetails = {
    frenchpress: {
      title: 'Traditional French Press',
      desc: 'Known for producing a heavy, full-bodied cup with a rich mouthfeel. Ideal for dark and medium roasts.',
      ratio: '1:15 (e.g. 30g coffee to 450g water)',
      grind: 'Coarse (sea salt texture)',
      temp: '200°F (93°C)',
      time: '4 minutes',
      steps: [
        'Preheat your French Press carafe with hot water, then discard the rinse water.',
        'Weigh out 30g of coarse ground coffee and add it to the carafe.',
        'Start your timer. Pour 450g of hot water, saturating all the grounds completely.',
        'Gently stir once with a wooden spoon, then place the plunger top on (do not press yet).',
        'Let it steep for 4 minutes.',
        'At the 4-minute mark, press the plunger down slowly with consistent, gentle pressure.',
        'Pour the fresh brew immediately into cups or a decanter to halt extraction.'
      ]
    },
    espresso: {
      title: 'Precision Espresso Extractions',
      desc: 'An intense, concentrated shot of coffee boasting thick, sweet crema. Highlighted by our dark roasts.',
      ratio: '1:2 (e.g. 18g coffee input to 36g liquid output)',
      grind: 'Fine (powdered sugar texture)',
      temp: '201°F (94°C)',
      time: '26 - 30 seconds',
      steps: [
        'Dry out your portafilter basket using a clean microfiber cloth.',
        'Grind 18g of espresso beans into your basket. Use a distribution tool to level.',
        'Tamp firmly and evenly until the bed of coffee is flat.',
        'Insert the portafilter into your group head and place your espresso cup on a scale below.',
        'Start the extraction pump and timer simultaneously.',
        'A good extraction will yield 36g of liquid espresso within 26 to 30 seconds.',
        'Swirl the shot to blend the crema layer before enjoying.'
      ]
    },
    pourover: {
      title: 'Artisanal Pour Over (Hario V60 / Chemex)',
      desc: 'Brings out bright acidity, delicate fruit, and clean floral notes. Preferred for light roasts.',
      ratio: '1:16 (e.g. 20g coffee to 320g water)',
      grind: 'Medium-Fine (sand texture)',
      temp: '198°F (92°C)',
      time: '3 minutes',
      steps: [
        'Fold the paper filter, place it in your cone dripper, and rinse with hot water. Discard rinse water.',
        'Add 20g of medium-fine ground coffee. Give it a gentle tap to level the bed.',
        'Start your timer. Pour 40g of hot water to wet the grounds and let it "bloom" for 30 seconds.',
        'Pour water slowly in concentric circles, avoiding the paper edge. Pour up to 150g.',
        'Let the water level drop slightly, then pour in stages up to the total target of 320g.',
        'Give the dripper a gentle swirl to ensure a flat, even drawdown.',
        'The water should drain completely through by the 3-minute mark.'
      ]
    },
    aeropress: {
      title: 'High-Velocity AeroPress',
      desc: 'Highly versatile, forgiving, and portable. Yields a rich cup with low acidity.',
      ratio: '1:11 (e.g. 16g coffee to 180g water)',
      grind: 'Medium (table salt texture)',
      temp: '195°F (90°C)',
      time: '2 minutes',
      steps: [
        'Place a paper filter inside the cap and rinse with hot water. Twist cap onto chamber.',
        'Place the AeroPress on top of a sturdy mug, then add 16g of medium ground coffee.',
        'Start your timer. Pour 180g of hot water into the chamber.',
        'Stir vigorously for 10 seconds to ensure even saturation.',
        'Insert the plunger tip slightly into the top of the chamber to create a vacuum seal. Let steep.',
        'At the 1.5-minute mark, remove the seal, stir once, then press down slowly and steadily.',
        'Stop pressing immediately when you hear a soft hissing sound.'
      ]
    },
    coldbrew: {
      title: 'Smooth, Low-Acidity Cold Brew',
      desc: 'Brewed with cold water over a long period. Extremely smooth and naturally sweet.',
      ratio: '1:8 (e.g. 100g coffee to 800g cold water)',
      grind: 'Extra Coarse (cracked pepper texture)',
      temp: 'Cold / Room Temperature',
      time: '16 - 20 hours',
      steps: [
        'Weigh out 100g of extra coarse coffee beans and place in a large glass jar.',
        'Add 800g of filtered room-temperature or cold water.',
        'Gently stir to make sure all coffee grounds are fully submerged.',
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
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-gold font-semibold">Educational Barista Craft</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold mt-2 text-cream">Brewing Guide</h1>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        <p className="text-sm text-cream/60 mt-4 max-w-md mx-auto leading-relaxed">
          Master the extraction methods of luxury coffee. Explore step-by-step guidelines compiled by our head Q-Graders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Navigation Tabs (3 columns) */}
        <aside className="lg:col-span-3 flex flex-col space-y-2 bg-[#1A1A1A] border border-gold/10 p-5 rounded-2xl h-fit">
          <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-3 block px-4">Brewing Methods</span>
          {brewMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setActiveBrew(method.id)}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeBrew === method.id
                  ? 'bg-gold text-darkbg shadow-md'
                  : 'text-cream/70 hover:bg-darkbg hover:text-gold'
              }`}
            >
              <Coffee className="w-4 h-4 flex-shrink-0" />
              <span>{method.label}</span>
            </button>
          ))}
        </aside>

        {/* Instructions Body (9 columns) */}
        <main className="lg:col-span-9 bg-[#1A1A1A] border border-gold/10 p-6 md:p-8 rounded-2xl">
          
          {/* Method Info */}
          <div className="border-b border-gold/10 pb-6 mb-8">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-gold tracking-wide">
              {active.title}
            </h2>
            <p className="text-sm text-cream/70 leading-relaxed mt-3 max-w-2xl">
              {active.desc}
            </p>
          </div>

          {/* Parameters Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 text-xs text-cream/80 bg-darkbg/45 p-6 rounded-xl border border-gold/5">
            <div className="flex items-center space-x-3">
              <Sliders className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block">Grind Size</span>
                <strong>{active.grind}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Coffee className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block">Ratio</span>
                <strong>{active.ratio}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Flame className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block">Water Temp</span>
                <strong>{active.temp}</strong>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Timer className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block">Steep Time</span>
                <strong>{active.time}</strong>
              </div>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-gold font-bold mb-4">Step-by-Step Directions</h3>
            {active.steps.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                {/* Number bullet */}
                <div className="w-6 h-6 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs text-cream/85 leading-relaxed pt-0.5">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Safety/Barista tip */}
          <div className="flex items-start space-x-3 bg-gold/5 border border-gold/25 p-4 rounded-xl mt-12 text-xs leading-relaxed text-cream/80">
            <Info className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <p>
              <strong>Barista Tip:</strong> Water quality makes up 98% of your brewed cup. Always use filtered water rather than tap water to prevent chlorine tastes from masking the coffee’s delicate volatiles.
            </p>
          </div>

        </main>

      </div>
    </div>
  );
}

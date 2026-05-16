import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Instagram } from "lucide-react";
import { Button } from "@/src/components/ui/button";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Community", "Discipline", "Iron", "Strength", "Gymrock"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative z-10">
      <div className="container mx-auto">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div className="flex gap-4 flex-col items-center w-full">
            <h1 className="text-5xl md:text-8xl lg:text-9xl tracking-tighter text-center font-black uppercase text-gymrock-black mb-8 md:mb-12">
              <span className="relative flex w-full justify-center overflow-hidden text-center h-[1.2em]">
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span className="block border-text-white text-transparent mt-2" style={{ WebkitTextStroke: '2px black' }}>
                First.
              </span>
            </h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl font-medium max-w-2xl text-center uppercase tracking-wider text-gray-400 mt-6"
            >
              Follow us on Instagram to join the journey. Sweat is our shared language.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <Button size="lg" className="gap-4 uppercase font-bold tracking-widest px-8">
              <Instagram className="w-4 h-4" /> Join The Journey
            </Button>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.9 }}
             className="mt-20 flex items-center gap-4 text-sm font-bold tracking-widest uppercase text-gymrock-black"
          >
             <span className="w-12 h-[2px] bg-gymrock-black"></span>
             Scroll to explore <ArrowDown className="w-4 h-4 animate-bounce" />
             <span className="w-12 h-[2px] bg-gymrock-black"></span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export { Hero };

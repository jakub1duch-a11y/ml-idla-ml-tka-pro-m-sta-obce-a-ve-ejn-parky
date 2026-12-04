import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { BENDY60_MASTER } from '@/lib/bendy60Hero';
import '@/styles/bendy-scroll-scene.css';

export default function BendyScrollScene() {
  const section = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const imageX = useTransform(scrollYProgress, [0.07, 0.39, 0.72, 1], [70, 0, 0, -14]);
  const imageOpacity = useTransform(scrollYProgress, [0.04, 0.33, 0.79, 1], [0.48, 1, 1, 0.58]);
  const mistOpacity = useTransform(scrollYProgress, [0.21, 0.39, 0.63, 0.81, 1], [0, 0, 0.85, 0.85, 0]);
  const textY = useTransform(scrollYProgress, [0.09, 0.37, 0.79, 1], [17, 0, 0, -7]);
  return (
    <section ref={section} className="bendy-story" aria-labelledby="bendy-story-title">
      <motion.div className="bendy-story__copy" style={reduce ? undefined : {y:textY}}>
        <p className="bendy-story__eyebrow">BENDY® / TVAR A PROVOZ</p>
        <h2 id="bendy-story-title">Jeden ohyb.<br />Jemná mlha.</h2>
        <p>Zaoblená nerezová trubka je výrazná i v klidu. Po spuštění se kolem ní rozptýlí jemná vodní mlha a nabídne osvěžení v horku.</p>
        <div className="bendy-story__links"><a href="#parametry">Technické parametry <ArrowDown size={16} aria-hidden="true" /></a><Link to="/poptavka">Poptat BENDY <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </motion.div>
      <figure className="bendy-story__visual">
        <motion.div className="bendy-story__product" style={reduce ? undefined : {x:imageX, opacity:imageOpacity}}>
          <img src={BENDY60_MASTER} alt="Studiový náhled nerezového mlžítka BENDY s charakteristickým ohybem" loading="lazy" decoding="async" />
          <motion.div className="bendy-story__vapour" aria-hidden="true" style={{opacity:reduce ? 0.52 : mistOpacity}} />
        </motion.div>
        <figcaption>BENDY® · ověřený studiový náhled, mlha ilustrační</figcaption>
      </figure>
    </section>
  );
}

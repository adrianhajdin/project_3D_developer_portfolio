import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({ index, review, name, mentions, imgPath }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.08, 0.55)}
    className='flex h-full flex-col rounded-2xl bg-black-200 p-6 sm:p-8'
  >
    <p aria-hidden='true' className='text-white font-black text-[40px] leading-none'>
      “
    </p>

    <p className='mt-3 text-white leading-relaxed'>{review}</p>

    <div className='mt-auto flex items-center gap-3 pt-7'>
      <img
        src={imgPath}
        alt={`${name} testimonial`}
        className='h-12 w-12 shrink-0 rounded-full object-cover'
      />
      <div className='min-w-0'>
        <p className='font-medium text-white'>{name}</p>
        <p className='mt-1 text-sm text-secondary'>{mentions}</p>
      </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <motion.section
      variants={staggerContainer()}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.05 }}
      className={`${styles.paddingX} mx-auto max-w-7xl pt-8 pb-12 sm:pb-16`}
      aria-labelledby='testimonials-heading'
    >
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What others say</p>
        <h2 id='testimonials-heading' className={styles.sectionHeadText}>
          Testimonials.
        </h2>
      </motion.div>

      <div className='mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-7 xl:grid-cols-3'>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} index={index} {...testimonial} />
        ))}
      </div>
    </motion.section>
  );
};

export default Feedbacks;

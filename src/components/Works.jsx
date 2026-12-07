import React from "react";
import Tilt from "react-tilt";

import { styles } from "../styles";
import { projects } from "../constants";

const ProjectCard = ({
  name,
  description,
  tags,
  image,
  imageFit = "object-cover",
  project_link,
}) => (
  <Tilt
    options={{
      max: 45,
      scale: 1,
      speed: 450,
    }}
    className='h-full w-full rounded-2xl border border-white/10 bg-tertiary p-5 shadow-card'
  >
    <a
      href={project_link}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={`View ${name} project`}
      className='group relative block h-[230px] w-full'
    >
      <img
        src={image}
        alt={`${name} project preview`}
        className={`h-full w-full rounded-2xl ${imageFit}`}
      />
      <span className='absolute bottom-3 right-3 rounded-full bg-black-200 px-4 py-2 text-sm text-white transition-colors group-hover:bg-black'>
        View project ↗
      </span>
    </a>

    <div className='mt-5'>
      <h3 className='text-white font-bold text-[24px]'>{name}</h3>
      <p className='mt-2 text-secondary text-[14px]'>{description}</p>
    </div>

    <div className='mt-4 flex flex-wrap gap-2'>
      {tags.map((tag) => (
        <p key={`${name}-${tag.name}`} className={`text-[14px] ${tag.color}`}>
          #{tag.name}
        </p>
      ))}
    </div>
  </Tilt>
);

const Works = () => (
  <section className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}>
    <span className='hash-span' id='work'>
      &nbsp;
    </span>

    <div>
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
    </div>

    <p className='mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary'>
      A selection of products and client work across web, mobile, commerce,
      real estate, and community platforms. Select a project image to explore
      the live experience or project details.
    </p>

    <div className='mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3'>
      {projects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </div>
  </section>
);

export default Works;

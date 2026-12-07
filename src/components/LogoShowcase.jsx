import { styles } from "../styles";
import { logoIconsList } from "../constants";

const LogoIcon = ({ icon }) => {
  return (
    <div className='marquee-item'>
      <img
        src={icon.imgPath}
        alt={icon.name}
        title={icon.name}
        className='max-h-10 max-w-full object-contain opacity-70 transition-opacity hover:opacity-100'
      />
    </div>
  );
};

const LogoShowcase = () => (
  <section className='logo-showcase mx-auto my-6 max-w-7xl sm:my-10'>
    <div className={`${styles.paddingX} mb-5 text-center`}>
      <p className={styles.sectionSubText}>Platforms &amp; communities</p>
      <h2 className='mt-2 text-2xl font-bold text-white'>
        Companies &amp; platforms
      </h2>
    </div>
    <div className='marquee'>
      <div className='gradient-edge' />
      <div className='gradient-edge' />
      <div className='marquee-box'>
        <div className='marquee-group'>
          {logoIconsList.map((icon) => (
            <LogoIcon key={icon.name} icon={icon} />
          ))}
        </div>
        <div className='marquee-group' aria-hidden='true'>
          {logoIconsList.map((icon) => (
            <LogoIcon key={icon.name} icon={icon} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default LogoShowcase;

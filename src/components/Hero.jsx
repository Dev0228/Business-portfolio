import styles from '../style'
import { discount, robot, atos } from '../assets'
import GetStarted from './GetStarted'
import { siteIdentity } from '../constants'

const Hero = () => {
  return (
    <section id='home' className={`flex md:flex-row flex-col ${styles.paddingY}`}>
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        <div className='flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2'>
          <img
            src={discount}
            alt='discount'
            className='w-[32px] h-[32px]'
          />
          <p className={`${styles.paragraph} ml-2`}>
            <span className='text-white'>{siteIdentity.companyName}</span>{" "}
            <span className='text-dimWhite'>·</span>{" "}
            <a className='text-white hover:text-secondary' href={`mailto:${siteIdentity.email}`}>{siteIdentity.email}</a>
          </p>
        </div>
        <div className='flex flex-row justify-between items-center w-full'>
          <h1 className='flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100.8px] leading-[75px]'>
            Senior <br className='sm:block hidden' />{" "}
            <span className='text-gradient'>Software Engineer</span>{" "}
          </h1>
          <div className='ss:flex hidden md:mr-4 mr-0'>
            <GetStarted/>
          </div>
        </div>
        <h1 className='font-poppins font-semibold ss:text-[68px] text-[52px] text-white ss:leading-[100px] leading-[75px] w-full'>
          Computer engineering services.
        </h1>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          {siteIdentity.fullName} · {siteIdentity.title}. I build reliable software with a focus on performance,
          maintainability, and delivery. Currently working at {siteIdentity.payer}.
        </p>
        <div className="flex flex-row items-center mt-6">
          <img src={atos} alt="ATOS" className="w-[120px] h-[36px] object-contain" />
        </div>
      </div>
      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
        <img
          src={robot}
          alt='hero'
          className='w-[100%] h-[100%] relative z-[5]'
        />
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient"/>
      </div>
      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted/>
      </div>
    </section>
  )
}

export default Hero

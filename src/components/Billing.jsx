import React from 'react'
import { bill } from '../assets'
import styles, { layout } from '../style'
import { siteIdentity } from '../constants'

const Billing = () => {
  return (
    <section id='about' className={layout.sectionReverse}>
      <div className={layout.sectionImgReverse}>
        <img
          src={bill}
          alt='about'
          className='w-[100%] h-[100%] relative z-[5]'
        />
        <div className='absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient'/>
        <div className='absolute z-[0] -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient'/>
      </div>
      <div className={layout.sectionInfo}>
        <h2 className={styles.heading2}>About <br className='sm:block hidden' /> {siteIdentity.companyName}</h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          {siteIdentity.fullName} is a {siteIdentity.title} providing {siteIdentity.service}.
          My work emphasizes clarity, reliability, and strong engineering fundamentals.
        </p>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Based in {siteIdentity.address.city}, {siteIdentity.address.country}. Available for remote work.
        </p>
      </div>  
    </section>
  )
}

export default Billing

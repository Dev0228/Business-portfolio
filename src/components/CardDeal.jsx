import React from 'react'
import { card } from '../assets'
import Button from './Button'
import styles, { layout } from '../style'

const CardDeal = () => {
  return (
    <section id='work' className={layout.section}>
      <div className={layout.sectionInfo}>
        <h2 className={styles.heading2}>Selected work <br className='sm:block hidden'/>and case studies.</h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          This section can showcase your best projects with a short summary,
          what you built, and the results.
        </p>
        <Button href="#contact" text="Ask for similar work" styles='mt-10' />
      </div>
      <div className={layout.sectionImg}>
        <img
          src={card}
          alt='work'
          className='w-[100%] h-[100%]'
        />
      </div>
    </section>
  )
}

export default CardDeal

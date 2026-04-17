import React from 'react'
import styles from '../style'
import Button from './Button'
import { siteIdentity } from '../constants'

const CTA = () => {
  return (
    <section className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
      <div className='flex-1 flex flex-col'>
        <h2 className={styles.heading2}>Have a project in mind?</h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Send a short description and I’ll reply with next steps and a quote.
        </p>
      </div>
      <div className={`${styles.flexCenter} sm:ml-10 ml-0`}>
        <Button href={`mailto:${siteIdentity.email}`} text="Email me" />
      </div>
    </section>
  )
}

export default CTA

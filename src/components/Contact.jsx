import React from "react";
import styles from "../style";
import { siteIdentity } from "../constants";

const Contact = () => {
  return (
    <section
      id="contact"
      className={`${styles.paddingY} ${styles.flexCenter} flex-col`}
    >
      <div className="w-full flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="flex-1">
          <h2 className={styles.heading2}>Contact</h2>
          <p className={`${styles.paragraph} mt-4 max-w-[520px]`}>
            For inquiries, send an email or call. You can also use the details below
            for business verification.
          </p>
        </div>

        <div className="flex-1 w-full bg-black-gradient-2 rounded-[20px] box-shadow p-8">
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-poppins font-normal text-dimWhite text-[14px] uppercase tracking-wide">
                Full name
              </p>
              <p className="font-poppins font-semibold text-white text-[18px]">
                {siteIdentity.fullName}
              </p>
            </div>

            <div>
              <p className="font-poppins font-normal text-dimWhite text-[14px] uppercase tracking-wide">
                Email
              </p>
              <a
                className="font-poppins font-semibold text-white text-[18px] hover:text-secondary break-all"
                href={`mailto:${siteIdentity.email}`}
              >
                {siteIdentity.email}
              </a>
            </div>

            <div>
              <p className="font-poppins font-normal text-dimWhite text-[14px] uppercase tracking-wide">
                Phone
              </p>
              <a
                className="font-poppins font-semibold text-white text-[18px] hover:text-secondary"
                href={`tel:${siteIdentity.phone.replace(/\s+/g, "")}`}
              >
                {siteIdentity.phone}
              </a>
            </div>

            <div>
              <p className="font-poppins font-normal text-dimWhite text-[14px] uppercase tracking-wide">
                Address
              </p>
              <p className="font-poppins font-semibold text-white text-[18px]">
                {siteIdentity.address.line1}
              </p>
              <p className="font-poppins font-normal text-dimWhite text-[16px] mt-1">
                {siteIdentity.address.city}, {siteIdentity.address.postalCode},{" "}
                {siteIdentity.address.country}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


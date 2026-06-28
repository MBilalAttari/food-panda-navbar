import React from "react";
import video from "../../assets/heroVideo.mp4";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={styles.container}>
      <div className={styles.videoSec}>
        <video className={styles.video} autoPlay muted loop playsInline>
          <source src={video} type="video/mp4" />
        </video>

        <h1 className={styles.head}>
          food
          <br />
          and groceries
          <br />
          in a tap
        </h1>
      </div>
      <div className={styles.textSec}>
        <p >
        We’re here to help you
        <br />
        live life the panda way. <br />
        Spend more time doing what you love –<br />
        we’ll take care of tasty meals, fresh <br />
        groceries and new flavours.
      </p>
      </div>
    </div>
  );
};

export default Hero;

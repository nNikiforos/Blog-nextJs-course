import Image from "next/image";

import classes from "./hero.module.css";

function Hero() {
  return (
    <section className={classes.hero}>
      <div className={classes.image}>
        <Image
          src="/images/site/nikos.jpg"
          alt="An image showing Nikos"
          width={300}
          height={300}
        ></Image>
      </div>
      <h1>Hi, I'm Nikos</h1>
      <p>
        I blog about web development - especially frontend frameworks like
        React.
      </p>
    </section>
  );
}
export default Hero;

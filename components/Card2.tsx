import Image from "next/image";
import React from "react";

interface Props {
  animation: string;
  imgUrl: string;
  delay?: number;
}

const Card2 = ({ imgUrl, animation, delay = 0 }: Props) => {
  return (
    <div data-aos="fade-left" data-aos-delay={delay}>
      <Image src={imgUrl} width={300} height={300} alt="random fox image" />
    </div>
  );
};

export default Card2;

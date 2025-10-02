import styled from "styled-components";
import { Bio } from "../../data/constants";
import Typewriter from "typewriter-effect";
import HeroImg from "../../images/HeroImage.jpg";
import HeroBgAnimation from "../HeroBgAnimation";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";

// ======================= Styled Components =======================
const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
  padding: 80px 30px;
  @media (max-width: 960px) {
    padding: 66px 16px;
  }
  @media (max-width: 640px) {
    padding: 32px 16px;
  }
  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
`;

const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const HeroLeftContainer = styled.div`
  width: 50%;
  order: 1;

  @media (max-width: 960px) {
    display: flex;
    align-items: center;
    order: 2;
    flex-direction: column;
    margin-bottom: 30px;
    justify-content: center;
    gap: 6px;
    width: 100%;
  }
`;

const HeroRightContainer = styled.div`
  width: 50%;
  order: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1000px; /* 3D effect-এর জন্য perspective দিতে হবে container-এ */
  @media (max-width: 960px) {
    margin-bottom: 80px;
    order: 1;
    width: 100%;
  }
  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

const Title = styled.div`
  color: ${({ theme }) => theme.text_primary};
  font-size: 50px;
  font-weight: 700;
  line-height: 68px;
  @media (max-width: 960px) {
    text-align: center;
  }
  @media (max-width: 640px) {
    text-align: center;
    font-size: 40px;
    line-height: 48px;
    margin-bottom: 8px;
  }
`;

const TextLoop = styled.div`
  color: ${({ theme }) => theme.text_primary};
  font-size: 32px;
  font-weight: 600;
  line-height: 68px;
  display: flex;
  gap: 12px;
  @media (max-width: 960px) {
    text-align: center;
    margin-left: 60px !important;
  }
  @media (max-width: 640px) {
    text-align: center;
    font-size: 22px;
    line-height: 48px;
    margin-bottom: 16px;
  }
`;

const Span = styled.div`
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
`;

const SubTitle = styled.div`
  color: ${({ theme }) => theme.text_primary + 95};
  font-size: 20px;
  line-height: 32px;
  text-align: justify;
  @media (max-width: 960px) {
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: 16px;
    line-height: 32px;
    margin-bottom: 16px;
  }
`;

const ResumeButton = styled.a`
  -webkit-appearance: button;
  -moz-appearance: button;
  appearance: button;
  text-decoration: none;
  width: 95%;
  max-width: 300px;
  text-align: center;
  padding: 16px 0;
  background-color: #d500ff;
  box-shadow: 20px 20px 60px #1f2634, -20px -20px 60px #1f2634;
  border-radius: 50px;
  font-weight: 700;
  font-size: 18px;
  margin-top: 35px;
  transition: all 0.3s ease;
  &:hover {
    background-color: transparent;
    border: 1px solid ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
  @media (max-width: 770px) {
    margin-top: 0;
    font-size: 15px;
    max-width: 200px;
  }
`;

const Img = styled(motion.img)`
  /* motion.img ব্যবহার করছি 3D hover effect-এর জন্য */
  width: 100%;
  height: 100%;
  max-width: 400px;
  max-height: 400px;
  border-radius: 100%;
  object-fit: cover;
  border: 2px solid ${({ theme }) => theme.primary};
  @media (max-width: 770px) {
    max-width: 280px;
    max-height: 280px;
  }
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 50%;
  right: 0;
  bottom: 0;
  left: 50%;
  width: 100%;
  height: 100%;
  max-width: 1300px;
  transform: translateX(-50%) translateY(-50%);
`;

// ======================= Hero Component =======================
const Hero = () => {
  // Framer Motion Values for 3D effect
  const x = useMotionValue(0.5); // horizontal mouse position
  const y = useMotionValue(0.5); // vertical mouse position

  // Rotation mapping
  const rotateX = useTransform(y, [0, 1], [10, -10]); // mouse vertical position → X rotation
  const rotateY = useTransform(x, [0, 1], [-10, 10]); // mouse horizontal position → Y rotation

  // Mouse move handler
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const posX = (e.clientX - rect.left) / rect.width; // 0 to 1
    const posY = (e.clientY - rect.top) / rect.height; // 0 to 1

    x.set(posX);
    y.set(posY);
  };

  // Mouse leave → reset rotation
  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div id="About">
      <HeroContainer>
        <HeroBg>
          <HeroBgAnimation />
        </HeroBg>
        <motion.div {...headContainerAnimation}>
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                {" "}
                <Title>
                  Hi, I am <br /> {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle>{Bio.description}</SubTitle>
              </motion.div>
              <ResumeButton>Check Resume</ResumeButton>
            </HeroLeftContainer>

            {/* HeroRightContainer - Framer Motion 3D hover effect applied */}
            <HeroRightContainer
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <Img
                src={HeroImg}
                alt="MD Shahadat Hossen"
                style={{
                  rotateX: rotateX,
                  rotateY: rotateY,
                  scale: 1.05, // hover করলে scale slightly বাড়বে
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 100, damping: 10 }} // smooth animation
              />
            </HeroRightContainer>
          </HeroInnerContainer>
        </motion.div>
      </HeroContainer>
    </div>
  );
};

export default Hero;

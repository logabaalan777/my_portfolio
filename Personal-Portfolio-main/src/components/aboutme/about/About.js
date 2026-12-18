import React from "react";
import { Container } from "react-bootstrap";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import Slide from "react-reveal/Slide";
import Fade from "react-reveal/Fade";
const About = () => {
  return (
    <div>
      <Container>
        {/* <Slide left > */}
        <Row className="mt-5">
          <Col md={5}>
            {/* <GreetingLottie animationPath="/lottie/coding.json" /> */}
            <Slide left>
              <lottie-player
                src="https://assets5.lottiefiles.com/packages/lf20_iv4dsx3q.json"
                background="transparent"
                speed="1"
                style={{ width: "100%", height: "90%" }}
                loop
                autoplay
              ></lottie-player>
            </Slide>
          </Col>

          <Col md={7}>
            <Fade duration={3000}>
              <p className="home-about-body">
                My name is <b className="purple">R S Logabaalan </b>
                and I am working as a <b className="purple">Robotics & AI - Engineer </b>
                at <b className="purple">Bharat Forge Ltd </b>
                in Pune, Maharastra.
                <br />
                <br />
                I am proficient in various programming languages such as &nbsp;
                <b className="purple">
                  {" "}
                  ROS2, C++, Java, Python, HTML, CSS and JavaScript.{" "}
                </b>
                <br />
                <br />
                I also have experience working with frameworks and libraries such as &nbsp;

                <b className="purple">
                  {" "}
                NodeJS, ReactJS, OpenCV, Pandas, Flask, Rest API's, Matplotlib, Seaborn and NumPy.{" "}
                </b>
                <br />
                <br />
                I am Graduated my B.Tech in AI & DS at &nbsp;
                <b className="purple">
                  {""}
                  Sri Eshwar College of Engineering, Coimbatore, TamilNadu
                </b>
                <br />
              </p>
            </Fade>
          </Col>
        </Row>
        {/* </Slide> */}
      </Container>
    </div>
  );
};

export default About;

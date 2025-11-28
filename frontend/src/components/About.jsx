import React from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowNarrowRight } from "react-icons/hi"

const About = () => {
    return (
        <section className='about' id='about'>
            <div className="container">
                <div className="banner">
                    <div className="top">
                        <h1 className='heading'>About Us</h1>
                        <p>The only thing we are serious about is FOOD!</p>
                    </div>
                    <p className='mid'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio reiciendis aliquam, enim eius corporis veritatis non quisquam quidem dolorem iusto unde, neque laborum? Rem nostrum voluptates doloribus, dignissimos amet aspernatur earum animi non sunt accusantium veritatis officiis, quaerat delectus? Ipsa quo nobis tempore eos saepe in temporibus ratione debitis quas?</p>
                    <Link to={"/"}>Explore Menu <span><HiOutlineArrowNarrowRight /></span></Link>
                </div>

                <div className="banner">
                    <img src="/about.png" alt="about" />
                </div>
            </div>

        </section>

    )
}

export default About
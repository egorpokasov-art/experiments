import Hero from "@/sections/Hero";
import Section from "@/layouts/Section";
import Services from "@/sections/Services";
import Studies from "@/sections/Studies";
import Process from "@/sections/Process";
import Team from "@/sections/Team";
import Testimonials from "@/sections/Testimonials";
import ContactUs from "@/sections/ContactUs";

export const metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <Hero />
      <Section
        title="Services"
        description="
          At our digital marketing agency,
          we offer a range of services to help businesses
          grow and succeed online. These services include:
        "
      >
        <Services />
      </Section>
      <Section
        title="Case Studies"
        description="
          Explore Real-Life Examples of Our Proven Digital Marketing Success
          through Our Case Studies
        "
      >
        <Studies />
      </Section>
      <Section
        title="Our Working Process"
        description="Step-by-Step Guide to Your Business Goals"
        mods={['max-width-s']}
      >
        <Process />
      </Section>
      <Section
        title="Team"
        description="
          Meet the skilled and experienced team behind our successful
          digital marketing strategies
        "
      >
        <Team />
      </Section>
      <Section
        title="Testimonials"
        description="
          Hear from Our Satisfied Clients: Read Our
          Testimonials to Learn More about Our Digital Marketing Services
        "
      >
        <Testimonials />
      </Section>
      <Section
        className=""
        title="Contact Us"
        description="Connect with Us: Let's Discuss Your Digital Marketing Needs"
        mods={['max-width-s']}
        id="contact-us-section"
      >
        <ContactUs />
      </Section>
    </>
  )
}
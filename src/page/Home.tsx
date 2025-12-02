import Everything from "../components/Everything";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TrustedCompanies from "../components/TrustedCompanies";
import What from "../components/What";
import FirstSection from "../components/FirstSection";
import UserInterface from "../components/UserInterface.tsx";
 import Tools from "../components/Tools.tsx"
 import Assessments from "../components/Assessments.tsx"
 import ClassManagement from "../components/ClassManagement.tsx";
 import Discussions from "../components/Discussions.tsx";
 import Integrations from "../components/Integrations.tsx";
 import Temoignage from "../components/Temoignage.tsx";
 import Resources from "../components/Resources.tsx";
 import Footer from "../components/Footer.tsx";

export default function HomePage() {
  return (
    <div>
      <Header/>
      <Hero/>
      <TrustedCompanies />
      <FirstSection />
      <What />
      <Everything />
      <UserInterface />
      <Tools />
      <Assessments />
      <ClassManagement />
      <Discussions />
      <Integrations />
      <Temoignage />
      <Resources />
      <Footer />
    </div>
  );
}

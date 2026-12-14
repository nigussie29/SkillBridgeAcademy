import { Routes, Route } from "react-router-dom";
import Portfolio from './pages/Portfolio.jsx';
import PythonSchool from "./pages/library/python/PythonSchool.jsx";
import PythonFoundationsCoursePage from "./pages/PythonFoundationsCoursePage.jsx";
import PythonFoundations from "./pages/library/python/PythonFoundations.jsx";
import PythonFoundationsModule from "./pages/library/python/PythonFoundationsModule.jsx";
import PythonLesson from "./pages/library/python/PythonLesson.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Mathematics from "./pages/library/Mathematics";
import CollegeMath from "./pages/library/CollegeMath.jsx";
import AIMathematics from "./pages/library/AIMathematics.jsx";
import MathematicsPathway from "./pages/library/mathematics/MathematicsPathway.jsx";
import MathematicsCourse from "./pages/library/mathematics/MathematicsCourse.jsx";
import MathematicsModule from "./pages/library/mathematics/MathematicsModule.jsx";
import MathematicsLesson from "./pages/library/mathematics/MathematicsLesson.jsx";
import MathematicsCompletion from "./pages/library/mathematics/MathematicsCompletion.jsx";
import Schools from "./pages/schools/Schools.jsx";
import ArtificialIntelligenceSchool from "./pages/schools/ArtificialIntelligence.jsx";
import AIFoundationsLessonOne from "./pages/schools/AIFoundationsLessonOne.jsx";
import AIFoundationsLessonTwo from "./pages/schools/AIFoundationsLessonTwo.jsx";
import AIFoundationsLessonThree from "./pages/schools/AIFoundationsLessonThree.jsx";
import AIFoundationsLessonFour from "./pages/schools/AIFoundationsLessonFour.jsx";
import AIFoundationsLessonFive from "./pages/schools/AIFoundationsLessonFive.jsx";
import AIFoundationsLessonSix from "./pages/schools/AIFoundationsLessonSix.jsx";
import AIFoundationsLessonSeven from "./pages/schools/AIFoundationsLessonSeven.jsx";
import AIFoundationsLessonEight from "./pages/schools/AIFoundationsLessonEight.jsx";
import AIFoundationsLessonNine from "./pages/schools/AIFoundationsLessonNine.jsx";
import AIFoundationsLessonTen from "./pages/schools/AIFoundationsLessonTen.jsx";
import AIFoundationsLessonEleven from "./pages/schools/AIFoundationsLessonEleven.jsx";
import AIFoundationsLessonTwelve from "./pages/schools/AIFoundationsLessonTwelve.jsx";
import AIFoundationsLessonThirteen from "./pages/schools/AIFoundationsLessonThirteen.jsx";
import AIFoundationsCoursePage from "./pages/AIFoundationsCoursePage.jsx";
import MathematicsSchool from "./pages/schools/Mathematics";
import AlgebraTwo from "./pages/library/highschool/AlgebraTwo.jsx";
import AlgebraTwoModule from "./pages/library/highschool/AlgebraTwoModule.jsx";
import AlgebraTwoLesson from "./pages/library/highschool/AlgebraTwoLesson.jsx";


import LinearAlgebraModule from "./pages/library/college/LinearAlgebraModule";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Resources from "./pages/Resources.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import RequestTutoring from "./pages/RequestTutoring.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Admin from "./pages/Admin.jsx";
import LessonPage from "./pages/LessonPage.jsx";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import LessonEnginePage from "./pages/LessonEnginePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LinearAlgebraCoursePage from "./pages/LinearAlgebraCoursePage.jsx";
import ProbabilityFoundations from "./pages/library/probability/ProbabilityFoundations.jsx";
import ProbabilityModule from "./pages/library/probability/ProbabilityModule.jsx";
import ProbabilityLesson from "./pages/library/probability/ProbabilityLesson.jsx";
import MasteryPage from "./pages/MasteryPage.jsx";
import InstructorPage from "./pages/InstructorPage.jsx";
import CreateCoursePage from "./pages/CreateCoursePage.jsx";
import CourseBuilderPage from "./pages/CourseBuilderPage.jsx";
import ModuleBuilderPage from "./pages/ModuleBuilderPage.jsx";
import LessonBuilderPage from "./pages/LessonBuilderPage.jsx";
import LessonBlueprintPage from "./pages/LessonBlueprintPage.jsx";
import AssessmentBuilderPage from "./pages/AssessmentBuilderPage.jsx";
import ResearchBuilderPage from "./pages/ResearchBuilderPage.jsx";
import PortfolioBuilderPage from "./pages/PortfolioBuilderPage.jsx";
import PublishCoursePage from "./pages/PublishCoursePage.jsx";
import TestSupabase from "./pages/TestSupabase";
import { Navigate } from "react-router-dom";
import LibraryHome from "./pages/library/LibraryHome.jsx";
import LinearAlgebraLesson from "./pages/library/college/LinearAlgebraLesson";
import LinearAlgebra from "./pages/library/college/LinearAlgebra";
import LinearAlgebraLessonsTest from "./pages/library/college/LinearAlgebraLessonsTest";
import MainNavbar from "./components/navigation/MainNavbar";
import HighSchoolMathematics from "./pages/library/highschool/HighSchoolMathematics";
import AlgebraOne from "./pages/library/highschool/AlgebraOne";
import Algebra1CoursePage from "./pages/Algebra1CoursePage.jsx";
import AlgebraOneModule from "./pages/library/highschool/AlgebraOneModule.jsx";
import AlgebraOneLesson from "./pages/library/highschool/AlgebraOneLesson.jsx";
import ComputerScience from "./pages/library/ComputerScience.jsx";
import ComputerScienceCourse from "./pages/library/computerScience/ComputerScienceCourse.jsx";
import ComputerScienceModule from "./pages/library/computerScience/ComputerScienceModule.jsx";
import ComputerScienceLesson from "./pages/library/computerScience/ComputerScienceLesson.jsx";
import ComputerScienceCompletion from "./pages/library/computerScience/ComputerScienceCompletion.jsx";
import DataAI from "./pages/library/DataAI.jsx";
import Robotics from "./pages/library/Robotics.jsx";
import RoboticsFoundations from "./pages/library/RoboticsFoundations.jsx";
import ElectronicsSensors from "./pages/library/ElectronicsSensors.jsx";
import PythonRaspberryPi from "./pages/library/PythonRaspberryPi.jsx";
import DataAILesson from "./pages/library/dataAi/DataAILesson.jsx";
import DataAICompletion from "./pages/library/dataAi/DataAICompletion.jsx";
import Pricing from "./pages/Pricing.jsx";



export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
          
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/lessons/:lessonSlug" element={<LessonPage />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-tutoring" element={<RequestTutoring />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/auth" element={<Navigate to="/login" replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/lesson-engine" element={<LessonEnginePage />} />
          <Route
  path="/lesson-engine/:lessonSlug"
  element={<LessonEnginePage />}
/>
<Route path="/portfolio" element={<Portfolio />} />
<Route
  path="/schools"
  element={<Schools />}
/>

<Route
  path="/schools/mathematics"
  element={<MathematicsSchool />}
/>
<Route path="/schools/artificial-intelligence" element={<ArtificialIntelligenceSchool />} />
<Route path="/schools/artificial-intelligence/ai-foundations" element={<AIFoundationsCoursePage />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-1" element={<AIFoundationsLessonOne />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-2" element={<AIFoundationsLessonTwo />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-3" element={<AIFoundationsLessonThree />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-4" element={<AIFoundationsLessonFour />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-5" element={<AIFoundationsLessonFive />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-6" element={<AIFoundationsLessonSix />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-7" element={<AIFoundationsLessonSeven />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-8" element={<AIFoundationsLessonEight />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-9" element={<AIFoundationsLessonNine />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-10" element={<AIFoundationsLessonTen />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-11" element={<AIFoundationsLessonEleven />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-12" element={<AIFoundationsLessonTwelve />} />
<Route path="/schools/artificial-intelligence/ai-foundations/module-1/lesson-13" element={<AIFoundationsLessonThirteen />} />
          <Route
path="/schools/mathematics"
  element={<MathematicsSchool />}
/>
<Route
  path="/library/computer-science"
  element={<ComputerScience />}
/>
<Route
  path="/library/computer-science/:courseSlug"
  element={<ComputerScienceCourse />}
/>
<Route
  path="/library/computer-science/:courseSlug/module/:moduleNumber"
  element={<ComputerScienceModule />}
/>
<Route
  path="/library/computer-science/:courseSlug/module/:moduleNumber/lesson/:lessonSlug"
  element={<ComputerScienceLesson />}
/>
<Route
  path="/library/computer-science/:courseSlug/completion"
  element={<ComputerScienceCompletion />}
/>

<Route
  path="/library/data-ai"
  element={<DataAI />}
/>
<Route
  path="/library/robotics"
  element={<Robotics />}
/>
<Route path="/library/robotics/robotics-foundations" element={<RoboticsFoundations />} />
<Route path="/library/robotics/robotics-foundations/lesson/:lessonSlug" element={<RoboticsFoundations />} />
<Route path="/library/robotics/robotics-foundations/:lessonSlug" element={<RoboticsFoundations />} />
<Route path="/library/robotics/electronics-and-sensors" element={<ElectronicsSensors />} />
<Route path="/library/robotics/electronics-and-sensors/lesson/:lessonSlug" element={<ElectronicsSensors />} />
<Route path="/library/robotics/electronics-and-sensors/:lessonSlug" element={<ElectronicsSensors />} />
<Route path="/library/robotics/python-and-raspberry-pi" element={<PythonRaspberryPi />} />
<Route path="/library/robotics/python-and-raspberry-pi/lesson/:lessonSlug" element={<PythonRaspberryPi />} />
<Route path="/library/robotics/python-and-raspberry-pi/:lessonSlug" element={<PythonRaspberryPi />} />
<Route
  path="/library/data-ai/module/:moduleNumber/lesson/:lessonSlug"
  element={<DataAILesson />}
/>
<Route
  path="/library/data-ai/completion"
  element={<DataAICompletion />}
/>
         
<Route
  path="/library/college/linear-algebra/module/:moduleNumber"
  element={<LinearAlgebraModule />}
/>
<Route
  path="/library/college/linear-algebra/completion"
  element={<MathematicsCompletion fixedCourseSlug="linear-algebra" />}
/>
 <Route
  path="/library/python"
  element={<PythonSchool />}
/>
<Route
  path="/library/python/python-foundations"
  element={<PythonFoundations />}
/>
<Route
  path="/library/python/python-foundations/module/:moduleNumber"
  element={<PythonFoundationsModule />}
/>
<Route
  path="/library/python/python-foundations/module/:moduleNumber/lesson/:lessonSlug"
  element={<PythonLesson />}
/>
<Route
  path="/library/python/python-foundations/completion"
  element={<ComputerScienceCompletion fixedCourseSlug="python-foundations" />}
/>
  <Route
  path="/dashboard"
  element={
    <ProtectedRoute allowedRoles={["student"]}>
      <Dashboard />
    </ProtectedRoute>
  }
/>
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
  path="/courses/linear-algebra-foundations"
  element={<LinearAlgebraCoursePage />}
/>
<Route
  path="/courses/python-foundations"
  element={<PythonFoundationsCoursePage />}
/>
<Route
  path="/courses/advanced-algebra-1"
  element={<Algebra1CoursePage />}
/>


          <Route 
          path="/projects/:id"
           element={<ProjectDetail />
        } 
        
        />
        
        <Route 
        path="/mastery" 
        element={<MasteryPage />}
         />
    <Route
  path="/instructor"
  element={
    <ProtectedRoute allowedRoles={["admin", "instructor"]}>
      <InstructorPage />
    </ProtectedRoute>
  }
/>    

<Route
  path="/instructor/create-course"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><CreateCoursePage /></ProtectedRoute>}
/>

<Route
  path="/instructor/courses"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><CourseBuilderPage /></ProtectedRoute>}
/>

<Route
  path="/instructor/modules"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><ModuleBuilderPage /></ProtectedRoute>}
/>

<Route
  path="/instructor/lessons"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><LessonBuilderPage /></ProtectedRoute>}
/>
<Route
  path="/instructor/lesson-blueprint"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><LessonBlueprintPage /></ProtectedRoute>}
/>
<Route
  path="/instructor/assessments"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><AssessmentBuilderPage /></ProtectedRoute>}
/>

<Route
  path="/instructor/research"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><ResearchBuilderPage /></ProtectedRoute>}
/>
<Route
  path="/library/college/linear-algebra"
  element={<LinearAlgebra />}
/>

<Route
  path="/instructor/portfolio"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><PortfolioBuilderPage /></ProtectedRoute>}
/>

<Route
  path="/instructor/publish"
  element={<ProtectedRoute allowedRoles={["admin", "instructor"]}><PublishCoursePage /></ProtectedRoute>}
/>
<Route
  path="/test-supabase"
  element={<TestSupabase />}
/>
<Route 
path="/library" 
element={<LibraryHome />} 
/>
<Route
  path="/library/mathematics"
  element={<Mathematics />}
/>
<Route
  path="/library/mathematics/pathway/:pathwaySlug"
  element={<MathematicsPathway />}
/>
<Route
  path="/library/mathematics/college"
  element={<CollegeMath />}
/>
<Route
  path="/library/mathematics/ai"
  element={<AIMathematics />}
/>
<Route
  path="/library/mathematics/course/:courseSlug"
  element={<MathematicsCourse />}
/>
<Route
  path="/library/mathematics/course/:courseSlug/module/:moduleNumber"
  element={<MathematicsModule />}
/>
<Route
  path="/library/mathematics/course/:courseSlug/module/:moduleNumber/lesson/:lessonSlug"
  element={<MathematicsLesson />}
/>
<Route
  path="/library/mathematics/course/:courseSlug/completion"
  element={<MathematicsCompletion />}
/>
  
<Route
  path="/test/linear-algebra-lessons"
  element={<LinearAlgebraLessonsTest />}
/>
<Route
  path="/library/college/linear-algebra/module/:moduleNumber/lesson/:lessonSlug"
  element={<LinearAlgebraLesson />}
/>
<Route
  path="/library/mathematics/high-school"
  element={<HighSchoolMathematics />}
/>
<Route
  path="/library/high-school/algebra-1"
  element={<AlgebraOne />}
/>
<Route
  path="/library/high-school/algebra-1/completion"
  element={<MathematicsCompletion fixedCourseSlug="algebra-1" />}
/>
<Route
  path="/library/high-school/algebra-2"
  element={<AlgebraTwo />}
/>
<Route
  path="/library/high-school/algebra-2/completion"
  element={<MathematicsCompletion fixedCourseSlug="algebra-2" />}
/>
<Route
  path="/library/high-school/algebra-2/module/:moduleNumber"
  element={<AlgebraTwoModule />}
/>
<Route
  path="/library/high-school/algebra-2/module/:moduleNumber/lesson/:lessonNumber"
  element={<AlgebraTwoLesson />}
/>
<Route
  path="/library/high-school/algebra-2"
  element={<AlgebraTwo />}
/>

<Route
  path="/library/high-school/algebra-2/module/:moduleNumber"
  element={<AlgebraTwoModule />}
/>

<Route
  path="/library/high-school/algebra-2/module/:moduleNumber/lesson/:lessonNumber"
  element={<AlgebraTwoLesson />}
/>
<Route
  path="/library/high-school/algebra-1/module/:moduleNumber"
  element={<AlgebraOneModule />}
/>
<Route
  path="/library/high-school/algebra-1/module/:moduleNumber/lesson/:lessonSlug"
  element={<AlgebraOneLesson />}
  
/>
<Route
  path="/library/mathematics/probability-foundations"
  element={<ProbabilityFoundations />}
  
/>
<Route
  path="/library/mathematics/probability-foundations/completion"
  element={<MathematicsCompletion fixedCourseSlug="probability-statistics" />}
/>
<Route
  path="/library/mathematics/probability-foundations/module/:moduleNumber"
  element={<ProbabilityModule />}
/>
<Route
  path="/library/mathematics/probability-foundations/module/:moduleNumber/lesson/:lessonSlug"
  element={<ProbabilityLesson />}
/>
   </Routes>
      </main>

      <Footer />
    </div>
  );
}

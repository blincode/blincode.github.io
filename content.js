// EDIT YOUR TEXT HERE. Keep the quotes and commas.
// To add a picture or slide PNG: upload it next to this file and put its
// name in images, e.g. images: ["slide1.png", "slide2.png"]
const SITE = {
  // Colour theme: "olive", "ocean" or "salmon"
  theme: "olive",
  initials: "YN",
  name: "Your Name",
  role: "Aspiring product manager",
  tags: ["Game dev", "Artist", "UX", "Marketing"],
  about: "I study computer science and business at the Open University and make indie games as a solo developer and artist.",
  // Keep only the skills you can give an example of
  skills: {
    "Product": ["Building and leading Agile teams", "Product visioning and roadmapping", "Product ownership (Agile, Scrum, Kanban)", "Customer and user research", "Concept testing and PMF validation"],
    "Business": ["New venture business strategy", "OKR and KPI development", "Financial modelling and business cases", "Competitive landscape analysis", "Digital marketing (social, search)"],
    "Design": ["UI/UX design (Sketch, Figma, Adobe InDesign)", "Prototyping (Figma, InVision)", "User flow and IA mapping", "Design and development handoff", "Usability testing"],
    "Technology": ["Front end (HTML, CSS, JavaScript, jQuery)", "Back-end basics (Python, API design)", "Product analytics (SQL, Segment, Amplitude)", "AI/ML basics (BigML, RapidMiner)", "System architecture and data model design"]
  },
  email: "you@example.com",
  linkedin: "",
  projects: [
    { id: "game", title: "Devoted Vampire", summary: "A dating sim I made. Add who it is for and what you did.", tags: ["Game design", "Art"], images: [] },
    { id: "ux", title: "University UX project", summary: "Add the problem, who had it and what you designed.", tags: ["UX", "University"], images: [] },
    { id: "disability", title: "Disability write-up", summary: "<h2>Lack of accessibility is a cultural problem</h2>
<p>Most accessibility failures start at the design stage and are the predictable result of what culture prioritizes. When the result and metrics are valued higher than all things like accessibility, which may not obviously but ironically impact the results themselves, they get overlooked. Lack of accessibility can be as small as having an interface that cannot be customized, so visually impaired users are unable to change it to fit their needs, and wheelchair users are unable to use self-service checkout counters due to the reach required to swipe their card.</p>
<h2>Importance of leadership and its impact</h2>
<p>One may consider this to be an issue of quality assurance or perhaps user experience design since specialists in said area should be responsible for ensuring the design meets the users' needs. However, the decisions and the results are impacted by decisions that happened way earlier down the line. It may be a case of accessibility being added as a late-stage compliance task, after the design has already been fixed.</p>
<h2>The impact of culture</h2>
<p>Schein&rsquo;s lily pond model gives perspective on how or why issues may go unnoticed. It identifies three distinct yet interconnected levels of culture: cultural artefacts are visible signs of the culture, like how the organization and office or workers may present themselves; espoused beliefs and values, such as mission statements and goals of the company that are openly displayed and considered to be the correct way of doing things; and finally, underlying basic assumptions, which are not communicated but considered the right way and may be considered to be wrong when challenged or violated. They may not be explicitly stated as obvious beliefs and values but are considered to be.&nbsp;</p>
<p>Specifically, the last part is why combating lack of accessibility may be difficult and not obvious. If the team's user profile is a young, sighted and capable user, users who may not be a perfect fit will be excluded. Even if the visible artefacts and missions may state the product is built for all.</p>
<p>The globe projects nine dimensions, giving some further perspective on this. Cultures that score higher on power distance may defer to seniors, so juniors may have less learning experience within the company later, leading to less competency as seniors, or may not have their perspectives taken seriously. Cultures low in humane orientation may prioritize shipping over human welfare, and performance orientation may reward velocity and metrics over accessibility, which, while not obviously, could impact these exact same metrics later down the line. In conclusion, the structure and cultural and leadership factors make a great impact on overall results and users.</p>
<h2>Importance of adaptive leadership</h2>
<p>Heifetz, Grashow, and Linsky developed the six principles for leading adaptive work, which could be a solution to some of the discussed problems.</p>
<p>Get on the balcony. Step back from the sprint board and ask why exclusion may occur. Try and find any basic underlying assumptions or any difficult to articulate situations that trigger an negative response.</p>
<p>Identify the adaptive challenge. What problems are due to assumptions, and which are due to technical issues?</p>
<p>Regulate distress. Challenging assumptions can lead to discomfort and may feel like exclusion to people. Change may need to be slowly brought in or suggested before it is accepted.</p>
<p>Maintain disciplined attention. Accessibility should still be considered relevant in tight deadlines.</p>
<p>Give the work back to the people. Empowering disabled users and staff to provide their input can be a learning experience for specialists and the entire team alike.</p>
<p>Protect voices of leadership from below. Ensure those who may be excluded are heard.&nbsp;</p>
<h2>Conclusions</h2>
<p>Accessibility should not be treated as a feature, and this starts with leadership and culture. Specifically disabled users should be included from the start rather than later down the pipeline. Changes like this could greatly improve the quality of a product manager, design lead or any other leadership figure and overall results.</p>", tags: ["Accessibility", "UX"], images: [] },
    { id: "next", title: "New product (in progress)", summary: "Add what you are exploring.", tags: ["Product", "In progress"], images: [] }
  ],
  // The headings shown on every project page. Write under each, per project id.
  headings: ["The problem", "My role", "What I learned", "Choices I made", "Outcome and next steps"],
  writeups: {
    game: ["", "", "", "", ""],
    ux: ["", "", "", "", ""],
    disability: ["", "", "", "", ""],
    next: ["", "", "", "", ""]
  }
};
